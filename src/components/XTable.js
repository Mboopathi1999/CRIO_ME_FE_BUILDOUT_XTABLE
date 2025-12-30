import React, { useState } from 'react';
import './XTable.css';

const initialData = [
  { date: "2022-09-01", views: 100, article: "Article 1"},
  { date: "2023-09-01", views: 100, article: "Article 1"},
  { date: "2023-09-02", views: 150, article: "Article 2"},
  { date: "2023-09-02", views: 120, article: "Article 3"},
  { date: "2020-09-03", views: 200, article: "Article 4"}
];

function XTable() {
  const [data, setData] = useState(initialData);

  const sortByDate = () => {
    const sorted = [...data].sort((a, b) => {
      // Primary sort: date (latest first)
      const dateA = new Date(a.date);
      const dateB = new Date(b.date);

      if (dateB.getTime() !== dateA.getTime()) {
        return dateB.getTime() - dateA.getTime();
      }

      // Secondary sort: views (decreasing order)
      return b.views - a.views;
    });
    setData(sorted);
  };

  const sortByViews = () => {
    const sorted = [...data].sort((a, b) => {
      // Primary sort: views (higher first)
      if (b.views !== a.views) {
        return b.views - a.views;
      }

      // Secondary sort: date (latest first)
      const dateA = new Date(a.date);
      const dateB = new Date(b.date);
      return dateB.getTime() - dateA.getTime();
    });
    setData(sorted);
  };

  return (
    <div className="xtable-container">
      <h1>Date and Views Table</h1>
      <div className="button-container">
        <button onClick={sortByDate}>Sort by Date</button>
        <button onClick={sortByViews}>Sort by Views</button>
      </div>
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Views</th>
            <th>Article</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => (
            <tr key={index}>
              <td>{item.date}</td>
              <td>{item.views}</td>
              <td>{item.article}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default XTable;
