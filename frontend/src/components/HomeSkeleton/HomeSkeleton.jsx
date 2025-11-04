import {Skeleton} from "@mui/material"
import styles from "./HomeSkeleton.module.css"

const HomeSkeleton = () => {
  return (
      <div className={styles.skeletonWrapper}>
        <Skeleton
            variant="rectangular"
            width="100%"
            height={40}
            animation="wave"
        />

        <Skeleton
            variant="rectangular"
            width="100%"
            height={500}
            animation="wave"
        />

        <div className={styles.section}>
          <Skeleton
              variant="text"
              width="30%"
              height={40}
              animation="wave"
              sx={{margin: "2rem 0 1 0"}}
          />
        </div>
        <div className={styles.grid}>
          {[1, 2, 3, 4].map((n) => (
              <div key={n} className={styles.card}>
                <Skeleton
                    variant="rectangular"
                    width="100%"
                    height={220}
                    animation="wave"
                    sx={{borderRadius: "0.75rem"}}
                />
                <Skeleton variant="text" width="80%" height={25} animation="wave"/>
                <Skeleton variant="text" width="40%" height={20} animation="wave"/>
              </div>
          ))}
        </div>
      </div>
  );
};

export default HomeSkeleton;
