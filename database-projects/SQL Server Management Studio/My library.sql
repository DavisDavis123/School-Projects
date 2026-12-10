create database my_library;
--tables: books, loans, authors
--columns in tables
--books: bookid, publishedyear,authorid
--authors:authorid, name, birthyear
--loans: loanid, bookid, borrowername, loandate,returndate
-- members: 
--relationsips between tables
--books and authors:one to many
--books and loans: one to many
--loans and members: one to many
 use my_library;

create table books (booksid int primary key,Title varchar(80) not null,genre varchar(50), PublishedYear int,
authorid int,foreign key(authorid)references authors(authorid));

--Inserting information into tables--

insert into books(booksid, Title, genre,PublishedYear,authorid) values
(101,'Romeo and Juliet','romance','1992',1);
insert into books(booksid, Title, genre,PublishedYear,authorid) values
(102,'Hamlet','romance','1997',1);
insert into books(booksid, Title, genre,PublishedYear,authorid) values
(103,'My life','hate','2007',2);

create table authors(authorid int primary key, name varchar(100)not null,birthyear date);
insert into authors (authorid,name,birthyear) values
(1,'William Shakesphere','1977-05-12');
insert into authors (authorid,name,birthyear) values
(2,'tshireletso mobama','1923-04-26');
insert into authors (authorid,name,birthyear) values
(3,'davido my money','2001-12-11');


create table loans (loansid int primary key, bookid int, memberid int, borrowername varchar(100) not null, loandate date, returndate
date, foreign key (bookid) references books(booksid), foreign key (memberid) references members(memberid) );
drop table loans;

insert into loans(loansid,bookid, memberid, borrowername,loandate, returndate) values
(4,101,20,'Vhugayla','2016-11-23','2016-12-05');
insert into loans(loansid,bookid, memberid, borrowername,loandate, returndate) values
(5,102,21,'Onias','2016-05-15','2016-12-05');
insert into loans(loansid,bookid, memberid, borrowername,loandate, returndate) values
(6,103,22,'leo','2017-02-11','2017-03-23');


create table members(memberid int primary key ,
name varchar (100) not null,
phone varchar(10),
membership_date date not null );
drop table members;
insert into members( memberid,name,phone,membership_date) values
(20,'Vhugayla','0792341234','2006-11-30');
insert into members( memberid,name,phone,membership_date) values
(21,'Onias','079234564','2011-05-11');
insert into members( memberid,name,phone,membership_date) values
(22,'leo','078756654','2012-01-02');
 
 

select * from authors;
select * from books;
select * from loans;
select * from members;

