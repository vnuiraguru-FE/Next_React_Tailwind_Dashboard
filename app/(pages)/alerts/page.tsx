import { Alert } from "@vnuiraguru/dashboard-ui";

export default function AlertsPage() {
  return (
    <div className="space-y-4 p-6">

      <Alert variant="success" title="Success">
        Profile updated successfully.
      </Alert>

      <Alert variant="warning" title="Warning">
        Your subscription is about to expire.
      </Alert>

      <Alert variant="error" title="Error" dismissible>
        Unable to save your changes.
      </Alert>

      <Alert variant="info" title="Information">
        A new update is available.
      </Alert>

    </div>
  );
}