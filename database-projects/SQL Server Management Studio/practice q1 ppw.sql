create database coffee_shop;
use coffee_shop;
create table sales(salesid int primary key,product varchar(50),quantity int, price decimal(5,2),saledate date);

insert into sales( salesid, product, quantity,price, saledate) values
(101,'ice coffe', 2, 50.00, '2025/10/11'),
(102,'hot chocolate', 5, 250.00, '2025/10/11'),
(103,'moca latte', 1, 37.50, '2025/10/12'),
(104,'ice latte', 6, 500.05, '2025/10/12'),
(105,'rooibos', 2, 53.00, '2025/10/14'),
(106,'black coffee', 3, 78.00, '2025/10/14'),
(107,'orange juice', 4, 123.00, '2025/10/21'),
(108,'frozen moca', 1, 67.00, '2025/10/21'),
(109,'ice coffe', 1, 25.00, '2025/10/23'),
(110,'mocha', 1, 99.99, '2025/10/23');

select * from sales;

select product, COUNT(*) as total_sales
from sales
group by product;

select product, sum(quantity) as total_items_sold
from sales
group by product;

select product, avg(price) as average_price
from sales
group by product;

select product,sum( quantity * price) as total_revenue
from sales
group by product;

select 
    product,
    sum(quantity) as total_quantity_sold,
    COUNT(*) as number_of_sales,
    avg(price) as average_price
from sales 
group by product; 
