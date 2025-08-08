import React, { useState } from "react";

//include images into your bundle
import rigoImage from "../../img/rigo-baby.jpg";

const Home = () => {

	const [ inputValue, setInputValue ] = useState("")
	const [ todos, setTodos ] = useState([])

	return (
		<div className="container todo-list">
			<h1><strong>Todos</strong></h1>
			<ul>
				<li>
					<input 
					type="text" 
					onChange={(event) => setInputValue(event.target.value)}
					value={inputValue}
					onKeyDown={(event) => {
						if (event.key === "Enter") {
							setTodos(todos.concat(inputValue));
							setInputValue("");
						}
					}}
					placeholder="What needs to be done?">
					</input>
				</li>
				{todos.length === 0 ? (
					<li className = "no-tasks">
						No tasks, add a task
					</li>
				) : (
				todos.map((item, index) => (
					<li className="task-item" key={index}>
						<span>{item}</span>
						<i class="fa-solid fa-x" 
						onClick ={()=> setTodos(todos.filter((_, currentIndex)=>index != currentIndex))}></i>
					</li>
				)))}
			</ul>
			<div>{todos.length} item left</div>
		</div>
	);
};

export default Home;