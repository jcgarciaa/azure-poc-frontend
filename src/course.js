import React, { Component } from "react";
import axios from 'axios';

const api = axios.create({
  baseURL: '/api/',
  headers: {
    'Content-Type': 'application/json'
  },
})

export default class CourseForm extends Component {
  state = {
    id: '',
    topic: '',
    name: '',
    description: '',
    courses: [],
    topics: []
  };

  onSubmit = (event) => {
    event.preventDefault();
    this.createCourse();
  };

  onChange = (event) => {
    this.setState({
      [event.target.name]: event.target.value
    });
  }

  componentDidMount() {
    try {
      this.getTopics();
      this.getCourses();
    } catch(err) {
      console.log(err);
    }
  }

  reload = () => {
    this.setState({ id: '', name: '', description: '', courses: [] });
    this.getCourses();
  }

  createCourse = () => {
    const { id, name, description } = this.state;
    const body = { id, name, description };
    console.log(`calling service /api/courses with payload ${JSON.stringify(body)}`);
    api.post("courses", body)
      .then(resp => { console.log("response from api:", { status: resp.status, text: resp.statusText }); this.reload(); })
      .catch(error => console.log(error));
  };

  getCourses = () => {
    console.log("calling service /api/courses");
    api.get("courses")
      .then(resp => { console.log("response from api:", resp); this.setState({ courses: resp.data }); })
      .catch(error => console.log(error));
  };

  getTopics = () => {
    console.log("calling service /api/topics");
    api.get("topics")
      .then(resp => { console.log("response from api:", resp); this.setState({ topics: resp.data }); })
      .catch(error => console.log(error));
  };

  render() {
    return (
      <div class="container">
        <h2>Create a new Course</h2>
        <div class="row justify-content-center">
          <div class="col">
            <form name="courseForm" id="courseForm" onSubmit={this.onSubmit}>
              <div class="form-group">
                <label for="id">ID</label>
                <input type="text" class="form-control" name="id" id="id" placeholder="Course ID" value={this.state.id} onChange={this.onChange}/>
              </div>
              <div class="form-group">
                <label for="topic">Topic</label>
                <input type="text" class="form-control" name="id" id="id" placeholder="Course ID" value={this.state.topic} onChange={this.onChange}/>
              </div>
              <div class="form-group">
                <label for="name">Name</label>
                <input type="text" class="form-control" name="name" id="name" placeholder="Course Name" value={this.state.name} onChange={this.onChange}/>
              </div>
              <div class="form-group">
                <label for="description">Description</label>
                <textarea class="form-control" name="description" id="description" rows="3" placeholder="Course Description" value={this.state.description} onChange={this.onChange}/>
              </div>
              <div class="form-group">
                <button type="submit" class="btn btn-primary">Submit</button>
              </div>
            </form>
          </div>
        </div>
        <hr width="80%"/>
        <h2>Available Courses</h2>
       {this.state.courses.length > 0 ? (
        <table class="table">
          <thead class="thead-light">
            <tr>
              <th scope="col-1">#</th>
              <th scope="col-2">ID</th>
              <th scope="col-2">Topic</th>
              <th scope="col-3">Name</th>
              <th scope="col-4">Description</th>
            </tr>
          </thead>
          <tbody>
            {this.state.courses.map((course, index) => (
            <tr>
              <td>{index + 1}</td>
              <td>{course.id}</td>
              <td>{course.topic}</td>
              <td>{course.name}</td>
              <td>{course.description}</td>
            </tr>
            ))}
          </tbody>
        </table>
        ) : (
        <p>No courses available</p>
        )}
      </div>
    )
  }
}