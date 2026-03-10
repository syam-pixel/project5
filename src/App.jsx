import React, { Component } from 'react'
import CourseCard from './CourseCard.jsx';
import './App.css';

export default class App extends Component {
  constructor(){
    super();
    this.state={courses:[
      {name:"Data Structure and Algorithms",duration:"40hrs",price:"Rs.100",img:"1.jpg"},
      {name:"Java Programming",duration:"30hrs",price:"Rs.80",img:"2.jpg"},
      {name:"maths",duration:"40hrs",price:"Rs.120",img:"3.jpg"},
      {name:"english",duration:"35hrs",price:"Rs.200",img:"4.jpg"},
    ]};
  }
  render() {
    const{courses}=this.state;
    return (
      <div>
        <div className='app'>
          <div className='header'>Course Catalog-2500080173. p.sasya syamala</div>
          <div className='section'>
            {courses.map((data)=>(
              <CourseCard data={data}/>
            ))}
          </div>
          <div className='footer'>Copyright@2026. All rights reserved. -sruthi.k- KLU </div>
        </div>
      </div>
    )
  }
}