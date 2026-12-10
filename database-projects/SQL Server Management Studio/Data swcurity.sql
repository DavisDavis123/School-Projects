create database dat_security;

use dat_security;

create table employee(employeeid int primary key, name varchar(100), department varchar(100),salary decimal (9,2));

insert into employee (employeeid,name,department,salary) values
(102,'Khomo Zuma','Human Resources',3500.00 ),
(103, 'Sayi Bee', 'IT Department', 5000.00),
(104,'Caroline Dickson','Finance', 8900.00),
(105, 'Brown Chris', 'Sales', 4500.50);

create table department( deppartmentid int primary key, department_name varchar(50));

insert into department( deppartmentid, department_name) values
(1,'Human Resources'),
(2,'IT Department'),
(3,'Finance'),
(4,'Sales');

select * from employee;
select * from department;

Use master;
Create login employeeadmin with password='Admin008',Check_policy = on;

create user employee1 for login employeeadmin;
use dat_security;
select * from employee;
--trying to acess as the user created
execute as user = 'employee1';
revert;

select * from department;
select * from employee;
--granting permission to user

grant select on dbo.employee
to employee1;
grant select on dbo.department
to employee1;
revert;

USE master;
DROP USER employee1;


USE dat_security;
CREATE USER employee1 FOR LOGIN employeeadmin;

GRANT SELECT ON dbo.employee TO employee1;
GRANT SELECT ON dbo.department TO employee1;

EXECUTE AS USER = 'employee1';

SELECT * FROM employee;
SELECT * FROM department;

REVERT;
revoke select on dbo.department from employee1;