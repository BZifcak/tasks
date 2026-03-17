import React, { useState } from "react";
import { Form } from "react-bootstrap";

export function CheckAnswer({
    expectedAnswer,
}: {
    expectedAnswer: string;
}): React.JSX.Element {
    const [ans,setAns] = useState<string>("");
    return (
        <div>
            <p>Check Answer</p>
            <Form.Group>
                <Form.Label>Enter Answer:</Form.Label>
                <Form.Control value={ans} onChange={(e: React.ChangeEvent<HTMLInputElement>)=>{setAns(e.target.value)}}/>
            </Form.Group>
            <div>{expectedAnswer === ans?"✔️" :"❌" }</div>
        </div>
    );
}
