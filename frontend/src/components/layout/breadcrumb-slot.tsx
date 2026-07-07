"use client";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { useBreadcrumbLabel } from "@/components/layout/breadcrumb-context";

export function BreadcrumbSlot() {
  const { currentLabel } = useBreadcrumbLabel();

  return <Breadcrumbs currentLabel={currentLabel} />;
}
