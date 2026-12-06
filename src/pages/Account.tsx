import { Button } from "@/components";
import { useLogout } from "@/features/auth/utils";
import { useAuth } from "@/stores";
import { BadgeCheck, LogOut, Mail, Shield, UserRound } from "lucide-react";

export default function Account() {
  const { name, email, username, authProvider, isEmailVerified } = useAuth();
  const { logout } = useLogout();

  return (
    <main className="w-full p-4">
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-4">
        <div className="rounded-xl border border-bor p-4">
          <div className="flex items-center gap-3">
            <div className="flex size-12 items-center justify-center rounded-full bg-sec/50 text-pri">
              <UserRound className="size-6" />
            </div>
            <div>
              <h1 className="text-xl font-medium normal-case">
                {name || "Your account"}
              </h1>
              <p className="text-sm text-text-mute">
                {username ? `@${username}` : "No username set"}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-bor p-4">
          <h2 className="text-lg font-medium normal-case">Profile</h2>
          <dl className="mt-4 flex flex-col divide-y divide-bor">
            <div className="flex items-center justify-between gap-4 py-3">
              <dt className="flex items-center gap-2 text-sm text-text-sec">
                <Mail className="size-4" /> Email
              </dt>
              <dd className="text-sm font-medium">{email || "—"}</dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-3">
              <dt className="flex items-center gap-2 text-sm text-text-sec">
                <Shield className="size-4" /> Login provider
              </dt>
              <dd className="text-sm font-medium capitalize">
                {authProvider || "local"}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-3">
              <dt className="flex items-center gap-2 text-sm text-text-sec">
                <BadgeCheck className="size-4" /> Email verified
              </dt>
              <dd
                className={
                  isEmailVerified
                    ? "text-sm font-medium text-success"
                    : "text-sm font-medium text-pending"
                }
              >
                {isEmailVerified ? "Verified" : "Not verified"}
              </dd>
            </div>
          </dl>
        </div>

        <div className="rounded-xl border border-bor p-4">
          <h2 className="text-lg font-medium normal-case">Session</h2>
          <p className="mt-1 text-sm text-text-sec">
            Logging out clears the in-memory access token and revokes the
            refresh cookie on the server.
          </p>
          <Button
            btnType="secondary"
            className="mt-4 w-full text-red-600 sm:w-auto"
            onClick={logout}
          >
            <LogOut className="size-4" />
            Log out
          </Button>
        </div>
      </div>
    </main>
  );
}
