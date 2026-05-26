1. core concepts

- **Database** : A structured collection of data that is stored and accessed electronically. It allows for efficient storage, retrieval, and management of data.
- **Table** : A collection of related data entries in a database, organized in rows and columns.
- **Row** : A single record in a database table, containing data for each column.
- **Column** : A vertical arrangement of data in a database table, representing a specific attribute or field.

- **Primary Key** : A unique identifier for each record in a database table, ensuring that each entry can be uniquely identified.
- **Foreign Key** : A field in a database table that creates a relationship between two tables, referencing the primary key of another table.
- **Index** : A data structure that improves the speed of data retrieval operations on a database table, at the cost of additional storage space and maintenance overhead.

- **Normalization** : Normalization is the process of organizing data in a database to reduce redundancy and improve data integrity. It involves dividing large tables into smaller, related tables and defining relationships between them.
  # data redundancy kam karna (duplicate data hataana)
  # data consistency maintain karna

   1. **Anomalies** : Anomalies are issues that can arise in a database when data is not properly normalized. There are three types of anomalies:

    - **Insertion Anomaly** : Occurs when certain data cannot be inserted into the database without the presence of other data.
   - **Update Anomaly** : Occurs when changes to data in one place require changes to be made in multiple places, leading to potential inconsistencies.
   - **Deletion Anomaly** : Occurs when the deletion of data results in the unintended loss of other related data.

  2. normal forms : Normal forms are a set of guidelines for designing a database to minimize redundancy and improve data integrity. The most common normal forms are:

    - **First Normal Form (1NF)** : No multi-valued attributes.
      example : student | course 
                ---------------
                John   | Math
                John   | Science
                Mary   | Math
    - **Second Normal Form (2NF)** : A table is in 2NF if it is in 1NF and all non-key attributes are fully functionally dependent on the primary key.
      example : student | course | grade
                -------------------------
                John   | Math   | A
                John   | Science| B
                Mary   | Math   | A
    - **Third Normal Form (3NF)** : A table is in 3NF if it is in 2NF and there are no transitive dependencies between non-key attributes. 
      example : student | course | grade | teacher
                --------------------------------------
                John   | Math   | A     | Mr. Smith
                John   | Science| B     | Mrs. Johnson
                Mary   | Math   | A     | Mr. Smith

    - **Boyce-Codd Normal Form (BCNF)** : A table is in BCNF if it is in 3NF and every determinant is a candidate key. 
      example : student | course | grade | teacher
                --------------------------------------
                John   | Math   | A     | Mr. Smith
                John   | Science| B     | Mrs. Johnson
                Mary   | Math   | A     | Mr. Smith



- **Denormalization** : Denormalization is the process of intentionally introducing redundancy into a database design to improve read performance. It involves combining tables or adding redundant data to reduce the number of joins required for queries.