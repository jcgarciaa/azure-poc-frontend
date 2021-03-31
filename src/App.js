import React from 'react';
//import logo from './logo.svg';
//import './App.css';
import TopicForm from './topic';
import CourseForm from './course';

function App() {
//  return (
//    <div className="App">
//      <header className="App-header">
//        <img src={logo} className="App-logo" alt="logo" />
//        <p>Edit <code>src/App.js</code> and save to reload.</p>
//        <a className="App-link" href="https://reactjs.org" target="_blank" rel="noopener noreferrer">Learn React</a>
//      </header>
//    </div>
//  );

//  return (<div><TopicForm/></div>);

  return (
    <div className="App">
      <ul class="nav nav-tabs" id="myTab" role="tablist">
        <li class="nav-item">
          <a class="nav-link active" id="topic-tab" data-toggle="tab" href="#topic" role="tab" aria-controls="topic" aria-selected="true">Topics</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" id="course-tab" data-toggle="tab" href="#course" role="tab" aria-controls="course" aria-selected="false">Courses</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" id="lesson-tab" data-toggle="tab" href="#lesson" role="tab" aria-controls="lesson" aria-selected="false">Lessons</a>
        </li>
      </ul>
      <div class="tab-content" id="myTabContent">
        <div class="tab-pane fade show active" id="topic" role="tabpanel" aria-labelledby="topic-tab">
          <TopicForm/>
        </div>
        <div class="tab-pane fade" id="course" role="tabpanel" aria-labelledby="course-tab">
          <div class="row justify-content-between">
            <div class="col"><h2>Available Courses</h2></div>
            <div class="col text-right"><button type="button" class="btn btn-md btn-primary">Add course</button></div>
          </div>
          <p>No courses available</p>
        </div>
        <div class="tab-pane fade" id="lesson" role="tabpanel" aria-labelledby="lesson-tab">
          <div class="row justify-content-between">
            <div class="col"><h2>Available Lessons</h2></div>
            <div class="col text-right"><button type="button" class="btn btn-md btn-primary">Add lesson</button></div>
          </div>
          <p>No lessons available</p>
        </div>
      </div>
    </div>
  );
}

export default App;

/*
<ul class="nav nav-tabs" id="myTab" role="tablist">
  <li class="nav-item">
    <a class="nav-link active" id="topic-tab" data-toggle="tab" href="#topic" role="tab" aria-controls="topic" aria-selected="true">Topics</a>
  </li>
  <li class="nav-item">
    <a class="nav-link" id="course-tab" data-toggle="tab" href="#course" role="tab" aria-controls="course" aria-selected="false">Courses</a>
  </li>
  <li class="nav-item">
    <a class="nav-link" id="lesson-tab" data-toggle="tab" href="#lesson" role="tab" aria-controls="lesson" aria-selected="false">Lessons</a>
  </li>
</ul>
<div class="tab-content" id="myTabContent">
  <div class="tab-pane fade show active" id="topic" role="tabpanel" aria-labelledby="topic-tab">
    <div class="row justify-content-between">
      <div class="col"><h2>Available Topics</h2></div>
      <div class="col text-right"><button type="button" class="btn btn-md btn-primary">Add topic</button></div>
    </div>
    <p>No topics available</p>
  </div>
  <div class="tab-pane fade" id="course" role="tabpanel" aria-labelledby="course-tab">
    <div class="row justify-content-between">
      <div class="col"><h2>Available Courses</h2></div>
      <div class="col text-right"><button type="button" class="btn btn-md btn-primary">Add course</button></div>
    </div>
    <p>No courses available</p>
  </div>
  <div class="tab-pane fade" id="lesson" role="tabpanel" aria-labelledby="lesson-tab">
    <div class="row justify-content-between">
      <div class="col"><h2>Available Lessons</h2></div>
      <div class="col text-right"><button type="button" class="btn btn-md btn-primary">Add lesson</button></div>
    </div>
    <p>No lessons available</p>
  </div>
</div>
*/