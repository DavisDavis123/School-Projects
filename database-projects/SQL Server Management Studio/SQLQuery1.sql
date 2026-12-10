Create database Data511;

use Data511;

create table customer1(customerID int not null,
                         Firstname char(15),
						 Lastname char(20) Not null,
						 Street char(25),
						 City char(20),
						 State char(2),
						 ZIPcode Char(10),
						 Phone char (13),
						 );

create table prodcut1 (productid int not null, name char(25), description char(30), Category char(15), Vendorid int ,
Vendorname char(30));

insert into prodcut1(productid , name , description , Category , Vendorid ,
Vendorname ) values
(1,'soccerball','soccer','sport',1,'moloko'),
(2,'rugbyball','rugby','sport',2,'bearnie'),
(3,'mouthguard','rugby','sport',1,'moloko'),
(4,'skateboard','skate','sport',1,'moloko');
 
alter table product1
drop column customerID;

create table invoice (InvoiceNumber int not null , customerID int , Invoicedata date, Totalsale numeric(9,2), Totalremmited numeric(9,2),
formofpayment char(10));

create table invoice_line(LineNumber int not null,InvoiceNumber int not null, productid int not null,Quantity int ,SalePrice Numeric(9,2));
insert into invoice_line(LineNumber,InvoiceNumber,productid,Quantity,SalePrice)values
(1,1,1,4,100.34);
insert into invoice_line(LineNumber,InvoiceNumber,productid,Quantity,SalePrice)values(2,2,2,30,2000),
(3,3,3,4,400),
(4,4,4,50,33400);

 create view rugby1 as
 select customer1.Firstname,
 customer1.Lastname,
 customer1.Street,
 customer1.City,
 customer1.State,
 customer1.ZIPcode,
 invoice.InvoiceNumber
 from customer1 join invoice on customer1.customerID=invoice.customerID;
 create view rugby2 as
 select customer1.Firstname,
 customer1.Lastname,
 customer1.Phone,
 customer1.State,
 customer1.City,
 customer1.Street,
 customer1.ZIPcode,
 invoice_line.productid
 from rugby1 join invoice_line on rugby1.InvoiceNumber=invoice_line.InvoiceNumber; 
