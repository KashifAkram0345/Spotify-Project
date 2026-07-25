import styles from "./Skeleton.module.scss";

export default function Skeleton({ rows = 4 }) {
  return (
    <div className={styles.skeleton}>
      {Array.from({ length: rows }).map((_, index) => (
        <span key={index} />
      ))}
    </div>
  );
}
