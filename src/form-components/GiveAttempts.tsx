import React, { useState } from "react";
import { Button, Form } from "react-bootstrap";

export function GiveAttempts(): React.JSX.Element {
    const [attempts, setAttempts] = useState<number>(3);
    const [requestedAttempts, setRequestedAttempts] = useState<number>(0);
    return (
        <div>
            <p>Give Attempts</p>
            <div>{`attempts left: ${attempts}`}</div>
            <Form.Group>
                <Form.Label>Request Attempts</Form.Label>
                <Form.Control
                    type="number"
                    value={requestedAttempts === 0? "":requestedAttempts}
                    onChange={(event :React.ChangeEvent<HTMLInputElement>)=>{parseInt(event.target.value)? setRequestedAttempts(parseInt(event.target.value)):setRequestedAttempts(0)}}
                />
            </Form.Group>
            <Button onClick={()=>{setAttempts(attempts-1)}} disabled={!attempts}>use</Button>
            <Button onClick={()=>{setAttempts(attempts + requestedAttempts)}}>gain</Button>
        </div>
    );
}
