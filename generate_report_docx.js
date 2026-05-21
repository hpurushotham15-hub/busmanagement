const fs = require('fs');
const { Document, Packer, Paragraph, HeadingLevel, TextRun } = require('docx');

const doc = new Document({
  sections: [
    {
      children: [
        new Paragraph({ text: 'College Bus Route Management System Report', heading: HeadingLevel.TITLE }),
        new Paragraph({ text: '2026-05-21', spacing: { after: 300 } }),

        new Paragraph({ text: '1. Executive Summary', heading: HeadingLevel.HEADING_1 }),
        new Paragraph('This system is a full-stack transport management application designed to manage college bus operations for admins, drivers, and students.'),
        new Paragraph('It provides admin management, driver assignment, student allocation, route and stop scheduling, payment tracking, and trip status reporting.'),
        new Paragraph('The application uses a React frontend, an Express backend, and a MySQL relational database to support role-based access and RESTful APIs.'),

        new Paragraph({ text: '2. System Architecture', heading: HeadingLevel.HEADING_1 }),
        new Paragraph({ text: '2.1 Component Breakdown', heading: HeadingLevel.HEADING_2 }),
        new Paragraph({ text: 'Presentation Layer', bullet: { level: 0 } }),
        new Paragraph('React frontend in frontend/ with Vite and Tailwind CSS.'),
        new Paragraph('Provides UI for admin, driver, and student operations and consumes backend APIs.'),
        new Paragraph({ text: 'Application Layer', bullet: { level: 0 } }),
        new Paragraph('Express.js backend in backend/ handling REST routes, authentication, controllers, and data access.'),
        new Paragraph({ text: 'Data Layer', bullet: { level: 0 } }),
        new Paragraph('MySQL relational database defined in backend/db.sql, accessed through mysql2 connection pooling.'),

        new Paragraph({ text: '2.2 DBMS Architecture', heading: HeadingLevel.HEADING_2 }),
        new Paragraph('The system follows a 3-tier architecture:'),
        new Paragraph({ text: '• Tier 1: Client browser / React frontend', bullet: { level: 0 } }),
        new Paragraph({ text: '• Tier 2: Node.js / Express application server', bullet: { level: 0 } }),
        new Paragraph({ text: '• Tier 3: MySQL database server', bullet: { level: 0 } }),
        new Paragraph('This separation confirms a decoupled frontend, backend, and persistence layer.'),

        new Paragraph({ text: '2.3 System Architecture Diagram', heading: HeadingLevel.HEADING_2 }),
        new Paragraph('The following Mermaid-style representation describes the component interaction:'),
        new Paragraph({ text: 'flowchart TD', spacing: { before: 200 } }),
        new Paragraph({ text: 'A[React Frontend]', indent: { left: 720 } }),
        new Paragraph({ text: 'B[Express API Server]', indent: { left: 720 } }),
        new Paragraph({ text: 'C[MySQL Database]', indent: { left: 720 } }),
        new Paragraph({ text: 'A -->|HTTP/REST| B', indent: { left: 720 } }),
        new Paragraph({ text: 'B -->|SQL Queries| C', indent: { left: 720 } }),
        new Paragraph({ text: 'B -->|JWT Auth| A', indent: { left: 720 } }),

        new Paragraph({ text: '3. Data Modeling & E-R Diagramming', heading: HeadingLevel.HEADING_1 }),
        new Paragraph({ text: '3.1 E-R Notation Definitions', heading: HeadingLevel.HEADING_2 }),
        new Paragraph({ text: 'Entity: A distinct data object or concept, such as students, drivers, buses, or payments.' }),
        new Paragraph({ text: 'Attribute: A property of an entity, such as email, capacity, fare, or status.' }),
        new Paragraph({ text: 'Primary Key: A unique identifier for a record, typically id.' }),
        new Paragraph({ text: 'Foreign Key: A reference to another entity to define relationships, such as route_id or assigned_bus_id.' }),
        new Paragraph({ text: 'Relationship: Association between entities, such as students assigned to buses or drivers assigned to routes.' }),

        new Paragraph({ text: '3.2 Key Entities and Attributes', heading: HeadingLevel.HEADING_2 }),
        new Paragraph({ text: 'Admins', bold: true }),
        new Paragraph('id PK, name, email unique, password, role, created_at'),
        new Paragraph({ text: 'Routes', bold: true, spacing: { before: 200 } }),
        new Paragraph('id PK, route_name, start_point, end_point, estimated_time, fare, created_at'),
        new Paragraph({ text: 'Buses', bold: true, spacing: { before: 200 } }),
        new Paragraph('id PK, bus_number unique, capacity, route_id FK, driver_id, status, created_at'),
        new Paragraph({ text: 'Bus Stops', bold: true, spacing: { before: 200 } }),
        new Paragraph('id PK, stop_name, route_id FK, stop_time, sequence_order, created_at'),
        new Paragraph({ text: 'Drivers', bold: true, spacing: { before: 200 } }),
        new Paragraph('id PK, name, email unique, password, phone, license_number, assigned_bus_id FK, role, created_at'),
        new Paragraph({ text: 'Students', bold: true, spacing: { before: 200 } }),
        new Paragraph('id PK, name, email unique, password, class, contact, assigned_bus_id FK, assigned_stop_id FK, created_at'),
        new Paragraph({ text: 'Payments', bold: true, spacing: { before: 200 } }),
        new Paragraph('id PK, student_id FK, bus_id FK, amount, status, payment_date, created_at'),
        new Paragraph({ text: 'Assignments', bold: true, spacing: { before: 200 } }),
        new Paragraph('id PK, student_id FK, bus_id FK, driver_id FK, created_at'),
        new Paragraph({ text: 'Trip Status', bold: true, spacing: { before: 200 } }),
        new Paragraph('id PK, bus_id FK, driver_id FK, route_id FK, status, trip_date, notes, created_at'),

        new Paragraph({ text: '3.3 E-R Diagram (Structured Representation)', heading: HeadingLevel.HEADING_2 }),
        new Paragraph('ROUTES 1--* BUSES'),
        new Paragraph('ROUTES 1--* BUS_STOPS'),
        new Paragraph('BUSES 1--* STUDENTS'),
        new Paragraph('BUSES 1--* PAYMENTS'),
        new Paragraph('BUSES 1--* ASSIGNMENTS'),
        new Paragraph('BUSES 1--* TRIP_STATUS'),
        new Paragraph('BUS_STOPS 1--* STUDENTS'),
        new Paragraph('DRIVERS 1--* BUSES'),
        new Paragraph('DRIVERS 1--* ASSIGNMENTS'),
        new Paragraph('DRIVERS 1--* TRIP_STATUS'),
        new Paragraph('STUDENTS 1--* PAYMENTS'),
        new Paragraph('STUDENTS 1--* ASSIGNMENTS'),

        new Paragraph({ text: '4. Key Findings & Recommendations', heading: HeadingLevel.HEADING_1 }),
        new Paragraph({ text: 'Findings', heading: HeadingLevel.HEADING_2 }),
        new Paragraph('The project is structured as a full-stack CRUD system with separate frontend, backend, and database tiers.'),
        new Paragraph('The MySQL schema is normalized and uses foreign keys for referential integrity between buses, routes, students, drivers, payments, assignments, and trip records.'),
        new Paragraph('Authentication uses JWT and bcrypt, while the backend uses prepared queries to reduce SQL injection risk.'),

        new Paragraph({ text: 'Recommendations', heading: HeadingLevel.HEADING_2 }),
        new Paragraph('Clarify redundant assignment fields between students.assigned_bus_id and the assignments table to avoid inconsistent state.'),
        new Paragraph('Standardize the driver/bus relationship direction to prevent duplicate assignment references.'),
        new Paragraph('Review role authorization across all endpoints for consistent security enforcement.'),
        new Paragraph('Document API contracts fully with request/response examples for easier integration testing.'),
        new Paragraph('Consider a dedicated route-scheduling or dispatching service to enhance route stop planning and student pickup workflows.'),

        new Paragraph({ text: '5. Assumptions', heading: HeadingLevel.HEADING_1 }),
        new Paragraph('This report is based on available backend schema, controller logic, and project documentation. Frontend details beyond package and routing structure were assumed to follow standard React UI patterns.'),
      ],
    },
  ],
});

Packer.toBuffer(doc).then((buffer) => {
  fs.writeFileSync('busmanagement_project_report.docx', buffer);
  console.log('Generated busmanagement_project_report.docx');
});
