// services/admin/application.service.ts
// Delegates all reads/writes to applicationRegistry.
// Calls registryEvents.emit() after every mutation so the admin context
// re-renders and the homemaker/delivery polling screens pick up status changes.

import { findByApplicant, findById, getAll, registry } from "@/store/applicationRegistry";
import { registryEvents } from "@/store/registryEvents";
import { Application, ApplicationStatus, UserRole } from "@/types/application";

function now() {
  return new Date().toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

class ApplicationService {
  async getApplications(): Promise<Application[]> {
    return [...getAll()];
  }

  async getApplication(id: string): Promise<Application | undefined> {
    return findById(id);
  }

  async getApplicationByApplicant(
    applicantId: string,
    role: UserRole,
  ): Promise<Application | undefined> {
    return findByApplicant(applicantId, role);
  }

  async updateStatus(
    id: string,
    status: ApplicationStatus,
    note?: string,
  ): Promise<Application> {
    const idx = registry.findIndex((a) => a.id === id);
    if (idx === -1) throw new Error(`Application ${id} not found`);

    const app = registry[idx];

    const updatedNotes = note
      ? [
          ...app.notes,
          {
            id: Date.now().toString(),
            message: note,
            createdAt: now(),
            createdBy: "Admin",
          },
        ]
      : app.notes;

    const updated: Application = {
      ...app,
      status,
      updatedAt: now(),
      notes: updatedNotes,
      timeline: [
        ...app.timeline,
        {
          id: Date.now().toString(),
          title: `Status changed to ${status.replace(/_/g, " ")}`,
          createdAt: now(),
        },
      ],
    };

    registry[idx] = updated;

    // Notify all subscribers (admin context + homemaker/delivery polling)
    registryEvents.emit();

    return { ...updated };
  }
}

export default new ApplicationService();
