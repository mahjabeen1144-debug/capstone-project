import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { SystemStatusCard } from "@/components/SystemStatusCard";

describe("SystemStatusCard", () => {
  it("renders the service name and operational status", () => {
    render(
      <SystemStatusCard
        result={{
          service: "api-gateway",
          status: "operational",
          uptime: "99.98%",
        }}
      />
    );

    expect(screen.getByRole("heading", { name: /system status card/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/system status for api-gateway/i)).toHaveTextContent(
      "operational"
    );
    expect(screen.getByLabelText(/system status for api-gateway/i)).toHaveTextContent(
      "api-gateway"
    );
  });
});
