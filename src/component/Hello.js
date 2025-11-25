import styles from './Hello.module.css';
import { useState } from 'react';

let Hello = () => {

    const [name, setName] = useState('Tom');

    /*
        let name = "Tom";
    function showName(){
        name = name === "Tom" ? "Jerry" : "Tom";
        document.getElementById("show_name").textContent = name;
    }
     */

    return (
        <div>
            <div>
                <div id='show_name'>{name}</div>
                <button onClick={() => {
                    //const newName = name === "Tom" ? "Jerry" : "Tom";
                    //setName(newName);
                    setName(name === "Tom" ? "Jerry" : "Tom");
                }}>showName</button>
            </div>
        </div>

    );
    //<div className={styles.box}>Hello</div>
    // /<button onClick={showName}>showName</button>
};

export default Hello;