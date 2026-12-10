create database CTU_Training_Solutions_Course_Management_System;

use CTU_Training_Solutions_Course_Management_System;

--Tables:
--STudent: studentid, name,phone, dateofbirthm,enrolleddate
--Courses: courseid,coursename, fee,
--Instructors: instructorid, name, phone
--course assignmemt: courseid, instructorid
--enrolled: enrolledid, studentid, courseid,enrolleddate

create table students(studentid int primary key, name varchar(100) not null, surname varchar (100)not null,
 phonenum varchar (10), dateofbirth date, enrolleddate date not null);

 insert into students(studentid,name,surname,phonenum, dateofbirth,enrolleddate) values
 (1,'Davis','MKhomobo','0791506585','2006-11-30','2025-02-13');
  insert into students(studentid,name,surname,phonenum, dateofbirth,enrolleddate) values
 (2,'Gomolemo','Matebwa','012345673','2004-12-03','2025-05-25');
  insert into students(studentid,name,surname,phonenum, dateofbirth,enrolleddate) values
 (3,'Khumo','Watermeis','0745643212','2005-01-12','2025-02-13');

create table courses(courseid int primary key, coursename varchar(200) not null, fee decimal(9,2) not null);

insert into courses(courseid,coursename,fee) values
(1,'IT Diploma in Network Design and Adminstration',76000);
insert into courses(courseid,coursename,fee) values
(2,'IT Diploma in Software Development',80000),
(3,' Diploma in Business Management',57000),
(4,' Diploma in Engenering',100000);


create table instructors (instructorid int primary key, name varchar(100), surname varchar (100),
phone varchar(10), course varchar (100));
drop table instructors;

insert into instructors (instructorid, name, surname,phone,course) values
(1,'Onias','Sayi','0897655436','IT in Network Design and Adminstration'),
(2,'Tosin','ELdgobile','0798543213','Diploma in Business Management'),
(3,'Qhawe','Mugube','0812343343','IT Diploma in Software Development'),
(4,'Lindiwe','Van der berg','0664456231','Diploma in Engenering');



CREATE TABLE enrollments (enrollmentid INT PRIMARY KEY , studentid INT, courseid INT,
enrolleddate DATE NOT NULL , status varchar(20) not null check ( status in ('active', 'completed', 'dropped')),
FOREIGN KEY (studentid) REFERENCES students(studentid),
FOREIGN KEY (courseid) REFERENCES courses(courseid));

insert into enrollments( enrollmentid,studentid,courseid,enrolleddate,status) values
(1,1,1,'2025-02-13','active'),
(2,2,2,'2025-05-25','completed');
insert into enrollments( enrollmentid,studentid,courseid,enrolleddate,status) values
(3,2,1,'2025-02-13','active'),
(4,3,2,'2025-02-13','dropped');



select * from enrollments;
select * from courses;
select * from instructors;
select * from students;










