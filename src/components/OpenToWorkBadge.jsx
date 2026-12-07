import React from "react";

const OpenToWorkBadge = ({ className = "" }) => (
  <p
    className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-green-700 dark:text-green-400 ${className}`}
  >
    <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
    Open to Tech Lead roles
  </p>
);

export default OpenToWorkBadge;
