import {createSlice, nanoid} from '@reduxjs/toolkit'

const initialState = {
    todos: [{id:1,text : "Task one" }]
}

//export 1
export const todoSlice = createSlice({
    name: 'Todo',
    initialState,
    reducers:{

        addTodo: (state,action) => {
            const todo = {
                id: nanoid(),
                text: action.payload
            }
            state.todos.push(todo)
        },

        removeTodo: (state, action) =>{
            state.todos = state.todos.filter((todo) => todo.id !== action.payload)
        }

    } 
})

//export 2
export const {addTodo, removeTodo} = todoSlice.actions //exported functionalities from actions

//export 3
export  default todoSlice.reducer