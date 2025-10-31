import React, { Component } from 'react'

export class NewsItem extends Component {
 
  render() {
    const { title, description, imageurl, newurl } = this.props;
    return (
      <div className="my-3">
        <div className="card" >
          <img src={imageurl?imageurl:"https://assets.bwbx.io/images/users/iqjWHBFdfxIU/i.8PPLvA4GUo/v0/1200x800.jpg"} className="card-img-top" alt="..." />
          <div className="card-body">
            <h5 className="card-title">{title}</h5>
            <p className="card-text">{description}</p>
            <a rel='noopener noreferrer' href={newurl} target="_blank" className="btn btn-sm btn-dark">
              Read More
            </a>
          </div>
        </div>
      </div>
    );
  }
}

export default NewsItem
