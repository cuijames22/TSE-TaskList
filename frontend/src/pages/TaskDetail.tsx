import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getTask } from "src/api/tasks";
import { Button, Page } from "src/components";
import styles from "src/pages/TaskDetail.module.css";

import type { Task } from "src/api/tasks";

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  dateStyle: "full",
  timeStyle: "short",
});

export function TaskDetail() {
  // useParams must be at the top level of the component (not inside useEffect)
  const { id } = useParams<{ id: string }>();
  // undefined = still loading; null = not found / error; Task = success
  const [task, setTask] = useState<Task | null | undefined>(undefined);

  useEffect(() => {
    if (!id) {
      setTask(null);
      return;
    }

    setTask(undefined);
    getTask(id)
      .then((result) => {
        if (result.success) {
          setTask(result.data);
        } else {
          setTask(null);
        }
      })
      .catch(() => {
        setTask(null);
      });
  }, [id]);

  return (
    <Page>
      <title>{task ? `${task.title} | TSE Todos` : "Task Detail | TSE Todos"}</title>

      <div className={styles.detail}>
        <p className={styles.homeLink}>
          <Link to="/">Back to home</Link>
        </p>

        {task === undefined ? null : task === null ? (
          <p className={styles.notFound}>This task doesn&apos;t exist.</p>
        ) : (
          <>
            <div className={styles.header}>
              <h1 className={styles.title}>{task.title}</h1>
              {/* Edit does nothing until Part 2.3 */}
              <Button kind="primary" label="Edit task" />
            </div>

            <p className={styles.description}>
              {task.description ? task.description : "(No description)"}
            </p>

            <div className={styles.metaRow}>
              <span className={styles.metaLabel}>Assignee</span>
              <span className={styles.metaValue}>
                {/* User profile UI comes in 2.3; show ID for now */}
                {task.assignee ? task.assignee._id : "Not assigned"}
              </span>
            </div>

            <div className={styles.metaRow}>
              <span className={styles.metaLabel}>Status</span>
              <span className={styles.metaValue}>{task.isChecked ? "Done" : "Not done"}</span>
            </div>

            <div className={styles.metaRow}>
              <span className={styles.metaLabel}>Date created</span>
              <span className={styles.metaValue}>{dateFormatter.format(task.dateCreated)}</span>
            </div>
          </>
        )}
      </div>
    </Page>
  );
}
