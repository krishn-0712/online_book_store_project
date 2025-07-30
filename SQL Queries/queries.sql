🔹 Basic Queries

-- 1. All Fiction books
SELECT * FROM books WHERE genre = 'Fiction';

-- 2. Books published after 1950
SELECT * FROM books WHERE published_year > 1950;

-- 3. Customers from Australia
SELECT * FROM customers WHERE country = 'Australia';

-- 4. Orders in November 2023
SELECT * FROM orders WHERE order_date BETWEEN '2023-11-01' AND '2023-11-30';

-- 5. Total stock of books
SELECT SUM(stock) AS Total_Stock FROM books;

-- 6. Most expensive book
SELECT * FROM books ORDER BY price DESC LIMIT 1;

-- 7. Customers who ordered more than 1 quantity
SELECT * FROM orders WHERE quantity > 1;

-- 8. Orders over $20
SELECT * FROM orders WHERE total_amount > 20;

-- 9. Unique genres
SELECT DISTINCT genre FROM books;

-- 10. Book with lowest stock
SELECT * FROM books ORDER BY stock LIMIT 1;

-- 11. Total revenue
SELECT SUM(total_amount) AS Total_Revenue FROM orders;

🔸 Advanced Queries

-- 1. Total books sold per genre
SELECT b.genre, SUM(o.quantity) AS Total_Books_Sold
FROM orders o
JOIN books b ON o.book_id = b.book_id
GROUP BY b.genre;

-- 2. Average price of Fantasy books
SELECT AVG(price) AS Average_Price
FROM books WHERE genre = 'Fantasy';

-- 3. Customers with at least 2 orders
SELECT o.customer_id, c.name, COUNT(o.order_id) AS Order_Count
FROM orders o
JOIN customers c ON o.customer_id = c.customer_id
GROUP BY c.name, o.customer_id
HAVING COUNT(order_id) >= 2;

-- 4. Most frequently ordered book
SELECT o.book_id, b.title, COUNT(o.order_id) AS Order_Count
FROM orders o
JOIN books b ON b.book_id = o.book_id
GROUP BY o.book_id, b.title
ORDER BY Order_Count DESC
LIMIT 1;

-- 5. Top 3 expensive Fantasy books
SELECT * FROM books
WHERE genre = 'Fantasy'
ORDER BY price DESC LIMIT 3;

-- 6. Books sold by author
SELECT b.author, SUM(o.quantity) AS Total_Books_Sold
FROM orders o
JOIN books b ON o.book_id = b.book_id
GROUP BY b.author;

-- 7. Cities where orders > $30
SELECT c.city, o.total_amount
FROM orders o
JOIN customers c ON o.customer_id = c.customer_id
WHERE o.total_amount > 30
GROUP BY c.city, o.total_amount;

-- 8. Customer who spent the most
SELECT c.customer_id, c.name, SUM(o.total_amount) AS Total_Spent
FROM orders o
JOIN customers c ON o.customer_id = c.customer_id
GROUP BY c.customer_id, c.name
ORDER BY Total_Spent DESC
LIMIT 1;

-- 9. Remaining stock after orders
SELECT b.book_id, b.title, b.stock AS Original_Stock,
       COALESCE(SUM(o.quantity), 0) AS Total_Ordered,
       b.stock - COALESCE(SUM(o.quantity), 0) AS Remaining_Stock
FROM books b
LEFT JOIN orders o ON b.book_id = o.book_id
GROUP BY b.book_id, b.title, b.stock;







