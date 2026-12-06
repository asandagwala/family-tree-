"use client";

import { useAuthActions } from "@convex-dev/auth/react";
import { useConvexAuth, useMutation } from "convex/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { api } from "@/convex/_generated/api";
import { useChat } from "@/components/chat/chat-context";
import { errorMessage } from "@/lib/people";
import { useSampleMode } from "@/lib/sample-mode";
import { btnSecondary, Modal } from "@/components/ui/modal";
import { ErrorNote } from "./auth-layout";

/**
 * "Delete my account", with a confirmation step. Shown only to signed-in
 * people. Deleting ends every session, so it also signs this browser out.
 */
export function DeleteAccountButton({ className = "" }: { className?: string }) {
  const { isAuthenticated } = useConvexAuth();
  const [open, setOpen] = useState(false);
  if (!isAuthenticated) return null;
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`text-xs text-muted hover:text-red-800 hover:underline ${className}`}
      >
        Delete my account
      </button>
      {open && <ConfirmDelete onClose={() => setOpen(false)} />}
    </>
  );
}

function ConfirmDelete({ onClose }: { onClose: () => void }) {
  const deleteAccount = useMutation(api.users.deleteAccount);
  const { signOut } = useAuthActions();
  const { exitSample } = useSampleMode();
  const chat = useChat();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function confirm() {
    setBusy(true);
    setError(null);
    try {
      await deleteAccount();
    } catch (e) {
      setBusy(false);
      setError(errorMessage(e));
      return;
    }
    // The sessions are already gone on the server; this clears this browser's cookie.
    await signOut().catch(() => {});
    exitSample();
    chat.reset();
    router.push("/");
  }

  return (
    <Modal title="Delete your account?" onClose={busy ? () => {} : onClose}>
      <div className="space-y-4 text-sm leading-relaxed text-ink/80">
        <p>This removes your name, email address and password, and signs you out on every device.</p>
        <p>
          Your family&apos;s tree stays with your family: people, photos and gatherings you added are not deleted. To
          have something removed from the tree, delete it first or ask a relative to.
        </p>
        <p>You can&apos;t undo this. To come back later, create a new account and join with the family code again.</p>
        {error && <ErrorNote>{error}</ErrorNote>}
        <div className="flex flex-wrap justify-end gap-2 pt-2">
          <button type="button" onClick={onClose} disabled={busy} className={btnSecondary}>
            Keep my account
          </button>
          <button
            type="button"
            onClick={() => void confirm()}
            disabled={busy}
            className="inline-flex items-center justify-center rounded-full bg-red-700 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-red-800 disabled:opacity-50"
          >
            {busy ? "Deleting…" : "Delete my account"}
          </button>
        </div>
      </div>
    </Modal>
  );
}
