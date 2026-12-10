 create database Book_store;
 use Book_store;
 create table books (ISBN varchar (100), title varchar(100),author char(100) ,genre varchar(100), price decimal(10,2),
 quantity_available int, storeid  int , locationid  int);


 select * from books;

 insert into books (ISBN, title,author, genre,price, quantity_available,storeid, locationid)
 values 
('9780670016616','The Great Gatsby','	F. Scott Fitzgerald','Classic Fiction'	,100.00,50,1,101),
('9780061120084',	'To Kill a Mockingbird','Classic Fiction',	'Classic Fiction',200.00,40,2,102),
('9780142407332','The Catcher in the Rye','J.D. Salinger','Classic Fiction',300.00,30,3,103);


select books.title,books.author
from books
where books.price <300.00;

select books.genre, 
sum( books.price * books.quantity_available) as value
from books
group by books.genre;

select avg (books.price *books.quantity_available)as averageprice
from books;
 
select books.author
 from books
 where (books.quantity_available)=30;