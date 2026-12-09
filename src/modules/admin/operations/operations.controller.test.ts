// src/modules/admin/operations/operations.controller.test.ts
import { beforeEach, describe, expect, it, vi } from "vitest";
import OperationsController from "./operations.controller";
import OperationsService from "./operations.service";

vi.mock("./operations.service", () => ({
  default: {
    getAtoms: vi.fn(),
    getAtom: vi.fn(),
    createAtom: vi.fn(),
    updateAtom: vi.fn(),
    discardAtom: vi.fn(),
    undiscardAtom: vi.fn(),
    deleteAtom: vi.fn(),
    getRecordings: vi.fn(),
    getRecording: vi.fn(),
    updateRecording: vi.fn(),
    reprocessRecording: vi.fn(),
    discardRecording: vi.fn(),
    undiscardRecording: vi.fn(),
    deleteRecording: vi.fn(),
    getCategories: vi.fn(),
    getCategory: vi.fn(),
    createCategory: vi.fn(),
    updateCategory: vi.fn(),
    discardCategory: vi.fn(),
    undiscardCategory: vi.fn(),
    deleteCategory: vi.fn(),
  },
}));

describe("OperationsController", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns parsed atoms and pagination on getAtoms success", async () => {
    vi.mocked(OperationsService.getAtoms).mockResolvedValue({
      data: {
        status: { code: 200, success: true, message: "OK" },
        data: [
          {
            id: "atom_1",
            type: "atom",
            attributes: {
              id: "atom_1",
              title: "Weekly Sync",
              source: "meeting",
              status: "completed",
            },
          },
        ],
        meta: {
          pagination: { page: 1, limit: 20, total_count: 1, total_pages: 1 },
        },
      },
    } as never);

    const result = await OperationsController.getAtoms({ page: 1 });

    expect(result.success).toBe(true);
    expect(result.atoms).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ id: "atom_1", title: "Weekly Sync" }),
      ]),
    );
    expect(result.pagination?.total_count).toBe(1);
  });

  it("returns error on getAtoms failure", async () => {
    vi.mocked(OperationsService.getAtoms).mockResolvedValue({
      data: {
        status: { code: 500, success: false, message: "Failed" },
        data: null,
      },
    } as never);

    const result = await OperationsController.getAtoms();

    expect(result.success).toBe(false);
    expect(result.atoms).toEqual([]);
    expect(result.error).toBeTruthy();
  });

  it("returns recording detail with transcripts on getRecording success", async () => {
    vi.mocked(OperationsService.getRecording).mockResolvedValue({
      data: {
        status: { code: 200, success: true, message: "OK" },
        data: {
          id: "rec_1",
          type: "recording",
          attributes: {
            id: "rec_1",
            title: "Standup Audio",
            status: "completed",
            transcripts: [
              { id: "t_1", sequence_index: 0, text: "Hello team" },
            ],
          },
        },
      },
    } as never);

    const result = await OperationsController.getRecording("rec_1");

    expect(result.success).toBe(true);
    expect(result.recording?.id).toBe("rec_1");
    expect(result.recording?.transcripts).toHaveLength(1);
  });

  it("creates and updates categories cleanly", async () => {
    vi.mocked(OperationsService.createCategory).mockResolvedValue({
      data: {
        status: { code: 201, success: true, message: "Created" },
        data: {
          id: "cat_1",
          type: "category",
          attributes: { id: "cat_1", name: "Engineering", slug: "engineering" },
        },
      },
    } as never);

    const created = await OperationsController.createCategory({
      name: "Engineering",
    });

    expect(created.success).toBe(true);
    expect(created.category?.name).toBe("Engineering");

    vi.mocked(OperationsService.deleteCategory).mockResolvedValue({
      data: {
        status: { code: 200, success: true, message: "Deleted" },
        data: null,
      },
    } as never);

    const deleted = await OperationsController.deleteCategory("cat_1");
    expect(deleted.success).toBe(true);
  });

  it("creates and updates atoms cleanly", async () => {
    vi.mocked(OperationsService.createAtom).mockResolvedValue({
      data: {
        status: { code: 201, success: true, message: "Created" },
        data: {
          id: "atom_2",
          type: "atom",
          attributes: { id: "atom_2", title: "Launch Note", source: "note" },
        },
      },
    } as never);

    const created = await OperationsController.createAtom({
      title: "Launch Note",
      source: "note",
    });
    expect(created.success).toBe(true);
    expect(created.atom?.title).toBe("Launch Note");

    vi.mocked(OperationsService.updateAtom).mockResolvedValue({
      data: {
        status: { code: 200, success: true, message: "Updated" },
        data: {
          id: "atom_2",
          type: "atom",
          attributes: { id: "atom_2", title: "Launch Note v2", shared: false },
        },
      },
    } as never);

    const updated = await OperationsController.updateAtom("atom_2", {
      title: "Launch Note v2",
      revoke_share: true,
    });
    expect(updated.success).toBe(true);
    expect(updated.atom?.title).toBe("Launch Note v2");
  });

  it("updates and reprocesses recordings cleanly", async () => {
    vi.mocked(OperationsService.updateRecording).mockResolvedValue({
      data: {
        status: { code: 200, success: true, message: "Updated" },
        data: {
          id: "rec_1",
          type: "recording",
          attributes: { id: "rec_1", title: "Renamed Call", status: "completed" },
        },
      },
    } as never);

    const updated = await OperationsController.updateRecording("rec_1", {
      title: "Renamed Call",
      status: "completed",
    });
    expect(updated.success).toBe(true);
    expect(updated.recording?.title).toBe("Renamed Call");

    vi.mocked(OperationsService.reprocessRecording).mockResolvedValue({
      data: {
        status: { code: 200, success: true, message: "Reprocessing" },
        data: {
          id: "rec_1",
          type: "recording",
          attributes: { id: "rec_1", title: "Renamed Call", status: "completed" },
        },
      },
    } as never);

    const reprocessed = await OperationsController.reprocessRecording("rec_1");
    expect(reprocessed.success).toBe(true);
  });
});
