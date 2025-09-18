import React from 'react';

class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  displayInfo() {
    return `Name: ${this.name}, Age: ${this.age}`;
  }
}

class Student extends Person {
  constructor(name, age, course) {
    super(name, age);
    this.course = course;
  }
  displayInfo() {
    return `${super.displayInfo()}, Course: ${this.course}`;
  }
}

class Teacher extends Person {
  constructor(name, age, subject) {
    super(name, age);
    this.subject = subject;
  }
  displayInfo() {
    return `${super.displayInfo()}, Subject: ${this.subject}`;
  }
}

const student = new Student('Alice', 20, 'Mathematics');
const teacher = new Teacher('Mr. Smith', 40, 'Physics');

export default function PersonDemo() {
  return (
    <div style={{
      border: '3px solid',
      borderRadius: '12px',
      padding: '2rem',
      marginTop: '2rem',
    }}>
      <h2>Person Class Hierarchy Demo</h2>
      <h3>Student Info</h3>
      <p>{student.displayInfo()}</p>
      <h3>Teacher Info</h3>
      <p>{teacher.displayInfo()}</p>
    </div>
  );
}