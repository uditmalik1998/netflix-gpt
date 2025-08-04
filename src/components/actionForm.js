import React from 'react'

const ActionForm = () => {
    return (
        <div className="pt-36">
            <form action="http://localhost:3001/create" method="POST">
                <input type="text" name="title" placeholder="Enter Title" />
                <textarea type="text" name="description" placeholder="Enter description" />
                <button>Add</button>
            </form>
        </div>
    )
}

export default ActionForm