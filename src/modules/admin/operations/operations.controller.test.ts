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
    getContacts: vi.fn(),
    getContact: vi.fn(),
    createContact: vi.fn(),
    updateContact: vi.fn(),
    discardContact: vi.fn(),
    undiscardContact: vi.fn(),
    deleteContact: vi.fn(),
    getAtomContacts: vi.fn(),
    getAtomContact: vi.fn(),
    createAtomContact: vi.fn(),
    updateAtomContact: vi.fn(),
    discardAtomContact: vi.fn(),
    undiscardAtomContact: vi.fn(),
    deleteAtomContact: vi.fn(),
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

  it("lists, creates, updates, discards, undiscards, and deletes contacts", async () => {
    vi.mocked(OperationsService.getContacts).mockResolvedValue({
      data: {
        status: { code: 200, success: true, message: "OK" },
        data: [
          {
            id: "contact_1",
            type: "contact",
            attributes: {
              id: "contact_1",
              email: "guts@example.com",
              display_name: "Guts",
              resolved_display_name: "Guts",
              linked: true,
              atoms_count: 2,
            },
          },
        ],
        meta: {
          pagination: { page: 1, limit: 20, total_count: 1, total_pages: 1 },
        },
      },
    } as never);

    const listed = await OperationsController.getContacts({ page: 1 });
    expect(listed.success).toBe(true);
    expect(listed.contacts[0].email).toBe("guts@example.com");

    vi.mocked(OperationsService.createContact).mockResolvedValue({
      data: {
        status: { code: 201, success: true, message: "Created" },
        data: {
          id: "contact_2",
          type: "contact",
          attributes: {
            id: "contact_2",
            email: "casca@example.com",
            resolved_display_name: "Casca",
            linked: false,
            atoms_count: 0,
          },
        },
      },
    } as never);

    const created = await OperationsController.createContact({
      email: "casca@example.com",
      display_name: "Casca",
    });
    expect(created.success).toBe(true);
    expect(created.contact?.resolved_display_name).toBe("Casca");

    vi.mocked(OperationsService.updateContact).mockResolvedValue({
      data: {
        status: { code: 200, success: true, message: "Updated" },
        data: {
          id: "contact_2",
          type: "contact",
          attributes: {
            id: "contact_2",
            email: "casca@example.com",
            resolved_display_name: "Casca Updated",
          },
        },
      },
    } as never);

    const updated = await OperationsController.updateContact("contact_2", {
      email: "casca@example.com",
      display_name: "Casca Updated",
    });
    expect(updated.success).toBe(true);
    expect(updated.contact?.resolved_display_name).toBe("Casca Updated");

    vi.mocked(OperationsService.discardContact).mockResolvedValue({
      data: {
        status: { code: 200, success: true, message: "Discarded" },
        data: { id: "contact_2", type: "contact", attributes: { id: "contact_2" } },
      },
    } as never);
    expect((await OperationsController.discardContact("contact_2")).success).toBe(true);

    vi.mocked(OperationsService.undiscardContact).mockResolvedValue({
      data: {
        status: { code: 200, success: true, message: "Restored" },
        data: { id: "contact_2", type: "contact", attributes: { id: "contact_2" } },
      },
    } as never);
    expect((await OperationsController.undiscardContact("contact_2")).success).toBe(true);

    vi.mocked(OperationsService.deleteContact).mockResolvedValue({
      data: { status: { code: 200, success: true, message: "Deleted" }, data: null },
    } as never);
    expect((await OperationsController.deleteContact("contact_2")).success).toBe(true);
  });

  it("lists, creates, updates, discards, undiscards, and deletes atom contacts", async () => {
    vi.mocked(OperationsService.getAtomContacts).mockResolvedValue({
      data: {
        status: { code: 200, success: true, message: "OK" },
        data: [
          {
            id: "ac_1",
            type: "atom_contact",
            attributes: {
              id: "ac_1",
              atom_id: "atom_1",
              atom_title: "Board Alignment",
              contact_id: "contact_1",
              contact_email: "guts@example.com",
              source: "calendar",
              rsvp_status: "accepted",
            },
          },
        ],
        meta: {
          pagination: { page: 1, limit: 20, total_count: 1, total_pages: 1 },
        },
      },
    } as never);

    const listed = await OperationsController.getAtomContacts({ page: 1 });
    expect(listed.success).toBe(true);
    expect(listed.atomContacts[0].atom_title).toBe("Board Alignment");

    vi.mocked(OperationsService.createAtomContact).mockResolvedValue({
      data: {
        status: { code: 201, success: true, message: "Created" },
        data: {
          id: "ac_2",
          type: "atom_contact",
          attributes: {
            id: "ac_2",
            atom_id: "atom_1",
            contact_id: "contact_2",
            source: "manual",
          },
        },
      },
    } as never);

    const created = await OperationsController.createAtomContact({
      atom_id: "atom_1",
      contact_id: "contact_2",
      source: "manual",
    });
    expect(created.success).toBe(true);
    expect(created.atomContact?.source).toBe("manual");

    vi.mocked(OperationsService.updateAtomContact).mockResolvedValue({
      data: {
        status: { code: 200, success: true, message: "Updated" },
        data: {
          id: "ac_2",
          type: "atom_contact",
          attributes: { id: "ac_2", speaker_label: "Speaker 2" },
        },
      },
    } as never);

    const updated = await OperationsController.updateAtomContact("ac_2", {
      speaker_label: "Speaker 2",
    });
    expect(updated.success).toBe(true);
    expect(updated.atomContact?.speaker_label).toBe("Speaker 2");

    vi.mocked(OperationsService.discardAtomContact).mockResolvedValue({
      data: {
        status: { code: 200, success: true, message: "Discarded" },
        data: { id: "ac_2", type: "atom_contact", attributes: { id: "ac_2" } },
      },
    } as never);
    expect((await OperationsController.discardAtomContact("ac_2")).success).toBe(true);

    vi.mocked(OperationsService.undiscardAtomContact).mockResolvedValue({
      data: {
        status: { code: 200, success: true, message: "Restored" },
        data: { id: "ac_2", type: "atom_contact", attributes: { id: "ac_2" } },
      },
    } as never);
    expect((await OperationsController.undiscardAtomContact("ac_2")).success).toBe(true);

    vi.mocked(OperationsService.deleteAtomContact).mockResolvedValue({
      data: { status: { code: 200, success: true, message: "Deleted" }, data: null },
    } as never);
    expect((await OperationsController.deleteAtomContact("ac_2")).success).toBe(true);
  });
});
