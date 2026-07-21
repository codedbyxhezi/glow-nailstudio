"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type AdminLogoutButtonProps = {
  className?: string;
};

export default function AdminLogoutButton({
  className,
}: AdminLogoutButtonProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const handleLogout = async () => {
    if (isSubmitting) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(
        "/api/admin/logout",
        {
          method: "POST",
        },
      );

      if (!response.ok) {
        setIsSubmitting(false);
        return;
      }

      router.replace("/admin/login");
      router.refresh();
    } catch {
      setIsSubmitting(false);
    }
  };

  return (
    <button
      type="button"
      className={className}
      onClick={handleLogout}
      disabled={isSubmitting}
    >
      {isSubmitting ? "Wird abgemeldet ..." : "Abmelden"}
      <span aria-hidden="true">→</span>
    </button>
  );
}