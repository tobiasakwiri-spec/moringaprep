import { useState } from "react";

function Article ({ title, date = 'November 16, 1982', preview }) {
    return(
        <article> 
            <h3>{title}</h3>
            <small>{date}</small>
            <p>{preview}</p>
        </article>
    );
}

export default Article