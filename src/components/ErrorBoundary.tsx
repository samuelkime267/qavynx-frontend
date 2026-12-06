import { Component, type ErrorInfo, type ReactNode } from "react";
import { Button } from "@/components";

type Props = {
  children: ReactNode;
};

type State = {
  hasError: boolean;
};

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Route crashed:", error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="w-full p-4">
          <div className="mx-auto flex max-w-lg flex-col items-start gap-4 rounded-xl border border-bor p-6">
            <h1 className="text-2xl font-medium normal-case">
              This page could not be rendered
            </h1>
            <p className="text-sm text-text-sec">
              The rest of the app is still running. Reload the route or go back
              to the dashboard.
            </p>
            <div className="flex w-full flex-col gap-2 sm:flex-row">
              <Button
                btnType="primary"
                onClick={() => window.location.reload()}
              >
                Reload
              </Button>
              <Button
                btnType="secondary"
                onClick={() => {
                  window.location.href = "/dashboard";
                }}
              >
                Go to dashboard
              </Button>
            </div>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
