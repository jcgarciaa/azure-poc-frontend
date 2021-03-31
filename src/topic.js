import React, { Component } from "react";
import axios from 'axios';

const api = axios.create({
  baseURL: '/api/',
  headers: {
    'Content-Type': 'application/json'
  },
})

export default class TopicForm extends Component {
  state = {
    id: '',
    name: '',
    description: '',
    topics: []
  };

  onSubmit = (event) => {
    event.preventDefault();
    this.createTopic();
  };

  onChange = (event) => {
    this.setState({
      [event.target.name]: event.target.value
    });
  }

  componentDidMount() {
    try {
      this.getTopics();
    } catch(err) {
      console.log(err);
    }
  }

  reload = () => {
    this.setState({ id: '', name: '', description: '', topics: [] });
    this.getTopics();
  }

  createTopic = () => {
    const { id, name, description } = this.state;
    const body = { id, name, description };
    console.log(`calling service /api/topics with payload ${JSON.stringify(body)}`);
    api.post("topics", body)
      .then(resp => { console.log("response from api:", { status: resp.status, text: resp.statusText }); this.reload(); })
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
        <h2>Create a new Topic</h2>
        <div class="row justify-content-center">
          <div class="col">
            <form name="topicForm" id="topicForm" onSubmit={this.onSubmit}>
              <div class="form-group">
                <label for="id">ID</label>
                <input type="text" class="form-control" name="id" id="id" placeholder="Topic ID" value={this.state.id} onChange={this.onChange}/>
              </div>
              <div class="form-group">
                <label for="name">Name</label>
                <input type="text" class="form-control" name="name" id="name" placeholder="Topic Name" value={this.state.name} onChange={this.onChange}/>
              </div>
              <div class="form-group">
                <label for="description">Description</label>
                <textarea class="form-control" name="description" id="description" rows="3" placeholder="Topic Description" value={this.state.description} onChange={this.onChange}/>
              </div>
              <div class="form-group">
                <button type="submit" class="btn btn-primary">Submit</button>
              </div>
            </form>
          </div>
        </div>
        <hr width="80%"/>
        <h2>Available Topics</h2>
       {this.state.topics.length > 0 ? (
        <table class="table">
          <thead class="thead-light">
            <tr>
              <th scope="col-1">#</th>
              <th scope="col-2">ID</th>
              <th scope="col-4">Name</th>
              <th scope="col-5">Description</th>
            </tr>
          </thead>
          <tbody>
            {this.state.topics.map((topic, index) => (
            <tr>
              <td>{index + 1}</td>
              <td>{topic.id}</td>
              <td>{topic.name}</td>
              <td>{topic.description}</td>
            </tr>
            ))}
          </tbody>
        </table>
        ) : (
        <p>No topics available</p>
        )}
      </div>
    )
  }
}