import React from "react";
import styles from "src/components/UserTag.module.css";

import type { User } from "src/api/users";

export type UserTagProps = {
  user?: User | null;
  className?: string;
};

export function UserTag({ user, className }: UserTagProps) {
  let tagClass = styles.tag;
  if (className) {
    tagClass += ` ${className}`;
  }

  if (!user) {
    return <div className={tagClass}>Not assigned</div>;
  }

  return (
    <div className={tagClass}>
      <img
        className={styles.avatar}
        src={user.profilePictureURL ? user.profilePictureURL : "/userDefault.svg"}
        alt=""
      />
      <span className={styles.name}>{user.name}</span>
    </div>
  );
}
