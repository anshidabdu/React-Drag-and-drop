import React, { useState } from 'react'
import "./App.css";

 import { useSensors, useSensor } from "@dnd-kit/core";
import{ DndContext, KeyboardSensor, PointerSensor, TouchSensor, closestCorners } from "@dnd-kit/core";
import { Column } from './components/Column/Column';

import { arrayMove, sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import { Input } from './components/Input/input';

export default function App() {
    const [tasks,setTasks] = useState([
      {id: 1,title: "Add tests to homepage"},
      {id: 2,title: "Fix styling in about section"},
      {id: 3,title: "Learn how to center a div"}
    ]);

    const addTask = (title) => {
      setTasks((tasks) => [...tasks, {id: tasks.length + 1,  title}]);
    }

  const getTaskPos = (id) => tasks.findIndex((task)  => task.id === id);


  const handleDragEnd = (event) => {
    const { active, over } = event;

    if(active.id === over.id)return;

    setTasks(tasks => {
      const originalPos = getTaskPos(active.id)
      const newPos = getTaskPos(over.id);

      return arrayMove(tasks, originalPos, newPos);

    });
  };

  

const sensors = useSensors(
  useSensor(PointerSensor),
  useSensor(TouchSensor),
  useSensor(KeyboardSensor, {
    coordinateGetter: sortableKeyboardCoordinates
  })
);


  return (
    <div className="App">
      <h2>My Tasks ✅</h2>
      <DndContext
      sensors={sensors}
      onDragEnd={handleDragEnd}
      collisionDetection={closestCorners}
      >
      <Input onSubmit={addTask}/> 
      <Column tasks={tasks}/>
      </DndContext>
    </div>
  );
}

