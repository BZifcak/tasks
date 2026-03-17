import React, { useState } from "react";
import { Form } from "react-bootstrap";


const colors = ["red","orange","teal","beige","cyan","lime","blue","purple"];

export function ChangeColor(): React.JSX.Element {
    const [color, setColor] = useState<string>("red");
    return (
        <div>
            <p>Change Color</p>
            <div>
                {colors.map((c:string)=>
                     <Form.Check
                        inline
                        key={c}
                        type="radio"
                        name = "colors"
                        label = {c}
                        value = {c}
                        checked = {c === color}
                        onChange={(e)=>{setColor(e.target.value)}}
                    />
                )}
            </div>
            <div data-testid = "colored-box" style ={{"background" : color}}>you have chosen {color}</div>
        </div>
    );
}
