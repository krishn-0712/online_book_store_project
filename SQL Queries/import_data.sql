-- IMPORT DATA FROM CSV FILES
-- Adjust file paths if needed

COPY Books(Book_ID, Title, Author, Genre, Published_Year, Price, Stock)
FROM 'C:/Users/hp/OneDrive/Desktop/Books.csv'
CSV HEADER;

COPY Customers(Customer_ID, Name, Email, Phone, City, Country)
FROM 'C:/Users/hp/OneDrive/Desktop/Customers.csv'
CSV HEADER;

COPY Orders(Order_ID, Customer_ID, Book_ID, Order_Date, Quantity, Total_Amount)
FROM 'C:/Users/hp/OneDrive/Desktop/Orders.csv'
CSV HEADER;