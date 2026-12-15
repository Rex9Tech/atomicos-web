// src/controllers/ai.controller.ts
import AiService from "./ai.service";
import {
  getApiError,
  parsePagyList,
  parseRecord,
} from "../../services/api.service";
import { IChatRequest, IChatResult, IMessage, IRoom } from "./types";
import SocketService, { ISocketMessage } from "../../services/socket.service";
import {
  IApiEnvelope,
  IApiPagination,
  IApiResponse,
  IApiResponseStatus,
  IJsonApiResource,
} from "../../models";
import { AppLocales, t } from "../../locales";
import { AI_MESSAGE_STATUS, AI_SOCKET_EVENTS } from "./constants";
import { setActiveAiRoomContext } from "../../helpers/aiRoomContext.helper";
import { ASYNC_OPERATION_STATUSES } from "../notification";
import { SpeechController } from "../speech";

const AI_SOCKET_EVENT_TYPES: readonly string[] = [
  AI_SOCKET_EVENTS.RESPONSE_READY,
  AI_SOCKET_EVENTS.RESPONSE_FAILED,
  AI_SOCKET_EVENTS.TTS_READY,
  AI_SOCKET_EVENTS.TTS_FAILED,
];

const AI_PROCESSING_MESSAGE_STATUSES: readonly string[] = [
  AI_MESSAGE_STATUS.QUEUED,
  AI_MESSAGE_STATUS.PROCESSING,
];

class AiController {
  private currentRoomId: string | null = null;
  private active = false;

  private syncRoomContext() {
    setActiveAiRoomContext({
      isViewingAiChat: this.active,
      activeRoomId: this.currentRoomId,
    });
  }

  setRoomId(id: string) {
    this.currentRoomId = id;
    this.syncRoomContext();
  }

  getCurrentRoomId(): string | null {
    return this.currentRoomId;
  }

  setActive(active: boolean) {
    this.active = active;
    this.syncRoomContext();
  }

  isActive(): boolean {
    return this.active;
  }

  subscribeToAiMessages(callback: (eventType: string) => void): () => void {
    const handleAiMessage = (event: ISocketMessage) => {
      const eventType =
        typeof event.data?.type === "string" ? event.data.type : "";
      const roomId =
        typeof event.data?.room_id === "string" ? event.data.room_id : "";

      if (
        event.type !== "notification" ||
        !AI_SOCKET_EVENT_TYPES.includes(eventType)
      ) {
        return;
      }

      if (
        eventType === AI_SOCKET_EVENTS.RESPONSE_READY &&
        (event.operation_status === ASYNC_OPERATION_STATUSES.QUEUED ||
          event.operation_status === ASYNC_OPERATION_STATUSES.PROCESSING)
      ) {
        return;
      }

      if (roomId && this.currentRoomId && roomId !== this.currentRoomId) {
        return;
      }

      callback(eventType);
    };

    SocketService.addListener(handleAiMessage);
    return () => SocketService.removeListener(handleAiMessage);
  }

  async queueTextToSpeech(messageId: string): Promise<{
    success: boolean;
    message?: string;
    error?: string;
  }> {
    return SpeechController.queueTextToSpeech(messageId);
  }

  async getRooms(params?: { page?: number; limit?: number }): Promise<{
    success: boolean;
    rooms: IRoom[];
    pagination?: IApiPagination | null;
    error?: string;
  }> {
    const response = await AiService.getRooms(params);
    const { status, data, meta } = response.data || {};

    if (status?.success) {
      if (
        data &&
        "rooms" in data &&
        Array.isArray((data as { rooms: IRoom[] }).rooms)
      ) {
        return {
          success: true,
          rooms: (data as { rooms: IRoom[] }).rooms,
          pagination: meta?.pagination,
        };
      }
      const { records, pagination } = parsePagyList<IRoom>(
        response as unknown as IApiResponse<
          IApiEnvelope<IJsonApiResource<IRoom>[]>
        >,
      );
      return {
        success: true,
        rooms: records,
        pagination: pagination ?? meta?.pagination,
      };
    }

    return {
      success: false,
      rooms: [],
      pagination: null,
      error: getApiError(response, t(AppLocales.Ai.Errors.LoadRooms)),
    };
  }

  async createRoom(title: string): Promise<{
    success: boolean;
    room?: IRoom;
    error?: string;
  }> {
    const response = await AiService.createRoom(title);
    const { status, data } = response.data || {};

    if (status?.success && data) {
      const roomRaw =
        "room" in data && typeof data.room === "object" && data.room !== null
          ? data.room
          : data;
      const parsedRoom = parseRecord<IRoom>(
        roomRaw as IJsonApiResource<IRoom> | IRoom,
      );
      this.currentRoomId = parsedRoom.id;
      this.syncRoomContext();
      return {
        success: true,
        room: parsedRoom,
      };
    }

    return {
      success: false,
      error: getApiError(response, t(AppLocales.Ai.Errors.CreateRoom)),
    };
  }

  async loadHistory(
    roomId: string | null = null,
    params?: { page?: number; limit?: number },
  ): Promise<{
    success: boolean;
    messages: IMessage[];
    roomId: string;
    processing: boolean;
    pagination?: IApiPagination | null;
    error?: string;
  }> {
    const response = await AiService.getHistory(
      roomId || this.currentRoomId || undefined,
      params,
    );
    const { status, data, meta } = response.data || {};

    if (status?.success && data) {
      const { records: messages } = parsePagyList(response);
      const rId = messages[0]?.room_id ?? roomId ?? "";
      const processing = messages.some((m) =>
        AI_PROCESSING_MESSAGE_STATUSES.includes(m.metadata?.status ?? ""),
      );
      this.currentRoomId = rId || null;
      this.syncRoomContext();
      return {
        success: true,
        messages,
        roomId: rId,
        processing,
        pagination: meta?.pagination,
      };
    }

    return {
      success: false,
      messages: [],
      roomId: roomId || this.currentRoomId || "",
      processing: false,
      pagination: null,
      error: getApiError(response, t(AppLocales.Ai.Errors.LoadHistory)),
    };
  }

  async chat(
    message: string,
    roomId: string | null = null,
  ): Promise<IChatResult> {
    const request: IChatRequest = { message };
    const activeRoomId = roomId || this.currentRoomId;
    if (activeRoomId) {
      request.room_id = activeRoomId;
    }

    const response = await AiService.chat(request);
    const envelope = (response.data || {}) as Record<string, unknown>;
    const status = envelope.status as IApiResponseStatus | undefined;
    const data = envelope.data;
    const meta =
      envelope.meta && typeof envelope.meta === "object"
        ? (envelope.meta as Record<string, unknown>)
        : undefined;

    if (status?.success && data) {
      const dataRecord =
        typeof data === "object" && !Array.isArray(data)
          ? (data as Record<string, unknown>)
          : undefined;
      const dataMeta =
        dataRecord?.meta && typeof dataRecord.meta === "object"
          ? (dataRecord.meta as Record<string, unknown>)
          : undefined;
      const rawList =
        dataRecord?.messages ||
        meta?.messages ||
        dataMeta?.messages ||
        envelope.messages;
      let parsedMessages: IMessage[] = [];

      if (Array.isArray(rawList) && rawList.length > 0) {
        parsedMessages = rawList.map((m) =>
          parseRecord<IMessage>(m as IJsonApiResource<IMessage> | IMessage),
        );
      } else if (Array.isArray(data)) {
        parsedMessages = data.map((m) =>
          parseRecord<IMessage>(m as IJsonApiResource<IMessage> | IMessage),
        );
      } else if (dataRecord?.data) {
        const single = parseRecord<IMessage>(
          dataRecord.data as IJsonApiResource<IMessage> | IMessage,
        );
        if (single) {
          parsedMessages = [single];
        }
      } else {
        const single = parseRecord<IMessage>(
          data as IJsonApiResource<IMessage> | IMessage,
        );
        if (single) {
          parsedMessages = [single];
        }
      }

      const rawRoomId =
        meta?.room_id ||
        dataMeta?.room_id ||
        dataRecord?.room_id ||
        envelope.room_id ||
        parsedMessages[0]?.room_id ||
        roomId ||
        this.currentRoomId ||
        "";
      const resolvedRoomId = typeof rawRoomId === "string" ? rawRoomId : "";

      if (resolvedRoomId) {
        this.currentRoomId = resolvedRoomId;
        this.syncRoomContext();
      }

      if (parsedMessages.length > 0) {
        return {
          success: true,
          messages: parsedMessages,
          roomId: resolvedRoomId,
          notice: status.message || undefined,
        };
      }
    }

    return {
      success: false,
      messages: [],
      error: getApiError(response, t(AppLocales.Ai.Errors.GetResponse)),
    };
  }

  async clearHistory(roomId: string | null = null): Promise<{
    success: boolean;
    error?: string;
  }> {
    const response = await AiService.clearHistory(
      roomId || this.currentRoomId || undefined,
    );
    const { status } = response.data || {};

    if (status?.success) {
      return { success: true };
    }

    return {
      success: false,
      error: getApiError(
        response,
        t(AppLocales.Ai.Errors.ClearHistory),
      ),
    };
  }

  async renameRoom(
    roomId: string,
    title: string,
  ): Promise<{
    success: boolean;
    title?: string;
    error?: string;
  }> {
    const response = await AiService.renameRoom(roomId, title);
    const { status, data } = response.data || {};

    if (status?.success && data) {
      const dataAny = data as Record<string, unknown>;
      const resolvedTitle =
        typeof dataAny.title === "string"
          ? dataAny.title
          : typeof (dataAny.attributes as Record<string, unknown> | undefined)
                ?.title === "string"
            ? ((dataAny.attributes as Record<string, unknown>).title as string)
            : title;
      return {
        success: true,
        title: resolvedTitle,
      };
    }

    return {
      success: false,
      error: getApiError(response, t(AppLocales.Ai.Errors.RenameRoom)),
    };
  }

  async deleteRoom(roomId: string): Promise<{
    success: boolean;
    error?: string;
  }> {
    const response = await AiService.deleteRoom(roomId);
    const { status } = response.data || {};

    if (status?.success) {
      if (this.currentRoomId === roomId) {
        this.currentRoomId = null;
        this.syncRoomContext();
      }
      return { success: true };
    }

    return {
      success: false,
      error: getApiError(response, t(AppLocales.Ai.Errors.DeleteRoom)),
    };
  }
}

export default new AiController();
