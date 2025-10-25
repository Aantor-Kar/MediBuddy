import React, { useEffect } from 'react';
import './Video.css';

const Video = (props) => {
    useEffect(() => {
        const videos = document.querySelectorAll('.video');
        const handleClick = (event) => {
            const video = event.currentTarget;
            const isExpanded = video.classList.contains('expanded');
            videos.forEach(v => v.classList.remove('expanded'));
            videos.forEach(v => v.classList.remove('dimmed'));
            if (!isExpanded) {
                video.classList.add('expanded');
                videos.forEach(v => v !== video && v.classList.add('dimmed'));
            }
        };
        videos.forEach(video => {
            video.addEventListener('click', handleClick);
        });
        // Cleanup
        return () => {
            videos.forEach(video => {
                video.removeEventListener('click', handleClick);
            });
        };
    }, []);

    return (
        <>
            <h2 className="heading">{props.category}-></h2>
            <div className="container gallery">
                <figure>
                    <video className="video" width="600" controls>
                        <source src={props.video1} type="video/mp4" />
                    </video>
                    <figcaption>{props.caption1}</figcaption>
                </figure>
                <figure>
                    <video className="video" width="600" controls>
                        <source src={props.video2} type="video/mp4" />
                    </video>
                    <figcaption>{props.caption2}</figcaption>
                </figure>
                <figure>
                    <video className="video" width="600" controls>
                        <source src={props.video3} type="video/mp4" />
                    </video>
                    <figcaption>{props.caption3}</figcaption>
                </figure>
                <figure>
                    <video className="video" width="600" controls>
                        <source src={props.video4} type="video/mp4" />
                    </video>
                    <figcaption>{props.caption4}</figcaption>
                </figure>
            </div>
        </>
    );
}

export default Video
