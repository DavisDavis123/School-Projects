Create database DAT511_database;

use DAT511_database;

create table customer(customerID int not null,
                         Firstname char(15),
						 Lastname char(20) Not null,
						 Street char(25),
						 City char(20),
						 State char(2),
						 ZIPcode Char(10),
						 Phone char (13),
						 );
						 
						select * from customer;



					

				
						drop view customer_gauteng;
						drop view gauteng_customers;





create table prodcut1 (productid int not null, name char(25), description char(30), Category char(15), Vendorid int ,
Vendorname char(30));
select * from product;


create table invoice (InvoiceNumber int not null , customerID int , Invoicedata date, Totalsale numeric(9,2), Totalremmited numeric(9,2),
formofpayment char(10));
select * from invoice;

create table invoice_line(LineNumber int not null,InvoiceNumber int not null, productid int not null,Quantity int ,SalePrice Numeric(9,2));

 create view rugby1 as
 select customer.Firstname,
 customer.Lastname,
 customer.Street,
 customer.City,
 customer.State,
 customer.ZIPcode,
 invoice.InvoiceNumber
 from customer join invoice on customer.customerID=invoice.customerID;




 


 






