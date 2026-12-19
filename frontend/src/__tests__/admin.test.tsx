import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { DataTable } from "../components/admin/DataTable";
import { EmptyState } from "../components/admin/EmptyState";
import { StatusBadge } from "../components/admin/StatusBadge";
import { adminNav, allAdminNavItems } from "../config/adminNav";
import { buildBreadcrumbs } from "../lib/adminBreadcrumbs";

describe("buildBreadcrumbs", () => {
  it("shows only the dashboard on /admin", () => {
    expect(buildBreadcrumbs("/admin")).toEqual([{ label: "Dashboard" }]);
  });

  it("uses nav labels and leaves the last crumb unlinked", () => {
    expect(buildBreadcrumbs("/admin/slider")).toEqual([
      { label: "Admin", href: "/admin" },
      { label: "Slider" },
    ]);
  });

  it("falls back to a readable label for unknown segments", () => {
    expect(buildBreadcrumbs("/admin/slider/new-slide").at(-1)?.label).toBe("New slide");
  });
});

describe("adminNav", () => {
  it("has unique ids and hrefs under /admin", () => {
    const ids = allAdminNavItems.map((i) => i.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(allAdminNavItems.every((i) => i.href.startsWith("/admin"))).toBe(true);
    expect(adminNav.length).toBeGreaterThan(0);
  });

  it("only the dashboard and slider are ready after milestone 3", () => {
    expect(allAdminNavItems.filter((i) => i.ready).map((i) => i.id)).toEqual(["dashboard", "slider"]);
  });
});

describe("admin UI components", () => {
  it("renders an empty state with title and description", () => {
    render(<EmptyState title="Nothing here" description="Add something." />);
    expect(screen.getByText("Nothing here")).toBeInTheDocument();
    expect(screen.getByText("Add something.")).toBeInTheDocument();
  });

  it("renders a status badge", () => {
    render(<StatusBadge tone="published">Published</StatusBadge>);
    expect(screen.getByText("Published")).toBeInTheDocument();
  });

  it("shows the empty node instead of a table when there are no rows", () => {
    render(
      <DataTable
        caption="Items"
        columns={[{ key: "n", header: "Name", render: (r: { n: string }) => r.n }]}
        rows={[]}
        getRowId={(r) => r.n}
        empty={<p>No items</p>}
      />,
    );
    expect(screen.getByText("No items")).toBeInTheDocument();
    expect(screen.queryByRole("table")).not.toBeInTheDocument();
  });

  it("renders rows with an accessible caption", () => {
    render(
      <DataTable
        caption="Items"
        columns={[{ key: "n", header: "Name", render: (r: { n: string }) => r.n }]}
        rows={[{ n: "First" }]}
        getRowId={(r) => r.n}
        empty={null}
      />,
    );
    expect(screen.getByRole("table", { name: "Items" })).toBeInTheDocument();
    expect(screen.getByText("First")).toBeInTheDocument();
  });
});
