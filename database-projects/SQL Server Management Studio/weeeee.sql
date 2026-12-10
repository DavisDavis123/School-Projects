create database bakery;
use bakery;

create table products (productid int not null primary key, productname varchar(100),quantitysold int, unitprice decimal (9,2), saledate date);

select * from products;
insert into products (productid, productname,quantitysold, unitprice,saledate) values
(1, 'Chocolate Muffin', 12, 15.00, '2025-06-20'),
(2, 'Blueberry Scone', 8, 12.50, '2025-06-20'),
(3, 'Banana Bread', 5, 18.00, '2025-06-21'),
(4, 'Croissant', 10, 14.00, '2025-06-21'),
(5, 'Cinnamon Roll', 6, 16.50, '2025-06-22'),
(6, 'Chocolate Muffin', 7, 15.00, '2025-06-22'),
(7, 'Banana Bread', 9, 18.00, '2025-06-22'),
(8, 'Croissant', 4, 14.00, '2025-06-22'),
(9, 'Blueberry Scone', 10, 12.50, '2025-06-23'),
(10, 'Cinnamon Roll', 3, 16.50, '2025-06-23');


select products.productname, quantitysold, unitprice
from products;
