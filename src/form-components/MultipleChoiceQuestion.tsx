import React, { useState } from "react";
import { Form } from "react-bootstrap";

export function MultipleChoiceQuestion({
    options,
    expectedAnswer,
}: {
    options: string[];
    expectedAnswer: string;
}): React.JSX.Element {
    const [selected, setSelected] = useState<string>(options[0] || "");
    console.log(options);
    return (
        <div>
            <p>Multiple Choice Question</p>
            <Form.Group controlId="multipleChoiceQuestionaire">
                <Form.Label>Select an answer</Form.Label>
                <Form.Select value={selected} onChange={(e)=>{setSelected(e.target.value)}}>
                    {options.map((o:string)=> <option key={o} value={o}>{o}</option>)}
                    </Form.Select>
            </Form.Group>
            {selected === expectedAnswer?"✔️":"❌"}
        </div>
    );
}
