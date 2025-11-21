import React from "react";
import styles from "./Chapter.module.css";
import { useParams ,useOutletContext} from "react-router-dom";
import courseData from "../../../data/courses.json"


function Chapter() {
  const {courseId, chapterId}=useParams();
  const course=useOutletContext();
  //const course=courseData.find((course)=>course.id===courseId)//.chapters.find((chapter)=>chapter===chapterId);
  const chapter=course.chapters.find((chapter1)=>chapter1.chapter==chapterId);
  console.log(chapterId);
  console.log("chapter",chapter);
  return (
    <div>
      <h1>{chapter.title}</h1>
      <h2>{chapter.description}</h2>
      <p className={styles.para}>{chapter.details}</p>
      <br />
      <br />
      <div className={styles.videos}>
        {/*TASK:5 CHAPTER VIDEO SRC SHOULD BE GIVEN IN THE SOURCE */}
        <iframe
          width="800"
          height="560"
          src={chapter.video}
          title="React Video"
          frameBorder="1"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
}

export default Chapter;
