// Experiment A
import React from "react";

// ProductCard Component
function ProductCard({ name, price, status }) {
  return (
    <div style={styles.card}>
      <h3>{name}</h3>
      <p>Price: ${price}</p>
      <p>Status: {status}</p>
    </div>
  );
}

// Main App Component
export default function App() {
  return (
    <div style={styles.container}>
      <h2 style={{ textAlign: "center" }}>Products List</h2>
      <div style={styles.cardContainer}>
        <ProductCard name="Wireless Mouse" price="25.99" status="In Stock" />
        <ProductCard name="Keyboard" price="45.5" status="Out of Stock" />
        <ProductCard name="Monitor" price="199.99" status="In Stock" />
      </div>
    </div>
  );
}

// Simple Styling
const style = {
  container: {
    padding: "20px",
    fontFamily: "Arial, sans-serif",
  },
  cardContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    marginTop: "20px",
  },
  card: {
    border: "1px solid #ddd",
    borderRadius: "10px",
    padding: "15px",
    width: "200px",
    textAlign: "center",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  },
};

// Experiment 2
import React, { useState } from "react";

export default function LibraryManagement() {
  // Initial list of books
  const [books, setBooks] = useState([
    { title: "1984", author: "George Orwell" },
    { title: "The Great Gatsby", author: "F. Scott Fitzgerald" },
    { title: "To Kill a Mockingbird", author: "Harper Lee" },
  ]);

  const [search, setSearch] = useState("");
  const [newTitle, setNewTitle] = useState("");
  const [newAuthor, setNewAuthor] = useState("");

  // Add new book
  const addBook = () => {
    if (newTitle.trim() === "" || newAuthor.trim() === "") return;
    setBooks([...books, { title: newTitle, author: newAuthor }]);
    setNewTitle("");
    setNewAuthor("");
  };

  // Remove book
  const removeBook = (index) => {
    const updatedBooks = books.filter((_, i) => i !== index);
    setBooks(updatedBooks);
  };

  // Filter books by search term
  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.container}>
      <h2>Library Management</h2>

      {/* Search */}
      <input
        type="text"
        placeholder="Search by title or author"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.input}
      />

      {/* Add new book */}
      <div style={styles.addSection}>
        <input
          type="text"
          placeholder="New book title"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          style={styles.input}
        />
        <input
          type="text"
          placeholder="New book author"
          value={newAuthor}
          onChange={(e) => setNewAuthor(e.target.value)}
          style={styles.input}
        />
        <button onClick={addBook} style={styles.button}>
          Add Book
        </button>
      </div>

      {/* Book list */}
      <ul style={styles.list}>
        {filteredBooks.map((book, index) => (
          <li key={index} style={styles.bookItem}>
            <span>
              <strong>{book.title}</strong> by {book.author}
            </span>
            <button onClick={() => removeBook(index)} style={styles.removeButton}>
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Styling
const styles = {
  container: {
    padding: "20px",
    fontFamily: "Arial, sans-serif",
    maxWidth: "600px",
    margin: "auto",
  },
  input: {
    padding: "8px",
    margin: "5px",
    border: "1px solid #ccc",
    borderRadius: "5px",
  },
  addSection: {
    display: "flex",
    alignItems: "center",
    gap: "5px",
    marginTop: "10px",
  },
  button: {
    padding: "8px 12px",
    background: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  list: {
    listStyle: "none",
    padding: 0,
    marginTop: "20px",
  },
  bookItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px",
    borderBottom: "1px solid #ddd",
  },
  removeButton: {
    background: "red",
    color: "#fff",
    border: "none",
    padding: "5px 10px",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

// Experiment 3

// Base class
class Person {
    constructor(name, age) {
      this.name = name;
      this.age = age;
    }
  
    // Method to display basic info
    displayInfo() {
      return `Name: ${this.name}, Age: ${this.age}`;
    }
  }
  
  // Subclass: Student
  class Student extends Person {
    constructor(name, age, course) {
      super(name, age); // Call parent constructor
      this.course = course;
    }
  
    // Override displayInfo
    displayInfo() {
      return `${super.displayInfo()}, Course: ${this.course}`;
    }
  }
  
  // Subclass: Teacher
  class Teacher extends Person {
    constructor(name, age, subject) {
      super(name, age);
      this.subject = subject;
    }
  
    // Override displayInfo
    displayInfo() {
      return `${super.displayInfo()}, Subject: ${this.subject}`;
    }
  }
  
  // Create instances
  const student1 = new Student("Alice", 20, "Computer Science");
  const teacher1 = new Teacher("Mr. Smith", 40, "Mathematics");
  
  // Demonstration
  console.log(student1.displayInfo());
  // Output: Name: Alice, Age: 20, Course: Computer Science
  
  console.log(teacher1.displayInfo());
  // Output: Name: Mr. Smith, Age: 40, Subject: Mathematics
  
