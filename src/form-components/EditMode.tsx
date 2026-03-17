import React, { useState } from "react";
import { Form } from "react-bootstrap";

export function EditMode(): React.JSX.Element {
    const [name, setName] = useState<string>("Your Name");
    const [studentStatus, setStudentStatus] = useState<boolean>(true);
    const [editMode, setEditMode] = useState<boolean>(false);


    return (
        <div>
            <p>Edit Mode</p>            
            {!editMode? 
            <div>{`${name}${studentStatus?" is a student":" is not a student"}`}</div>
            :<><Form.Group>
                <Form.Label>Enter Name</Form.Label>
                <Form.Control 
                    id = "info-textarea"
                    value = {name}
                    onChange={(e)=>{setName(e.target.value)}}
                />
            </Form.Group>
            <Form.Check
                inline
                type="checkbox"
                checked ={studentStatus}
                id = "student-checkbox"
                label = "student"
                onChange = {(e)=>{setStudentStatus(e.target.checked)}}

            />
            </>
            }
            <div>
            <Form.Check
                inline
                id = "swap-modes"
                label = {editMode?"Edit info":"Save Changes"}
                type = "switch"
                checked = {editMode}
                onChange = {()=>{setEditMode(!editMode)}}
            />
            </div>
        </div>
    );
}
