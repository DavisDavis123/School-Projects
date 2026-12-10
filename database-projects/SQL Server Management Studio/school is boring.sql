create database gay_ppl_in_class;
use gay_ppl_in_class;

create table people(
firstname varchar(100), lastname varchar(100), Age int not null, gayness_level int);



insert into people ( firstname, lastname, Age, gayness_level) values
('leo','dlamini',18,100),
('Vhugayla','Gaymaster',12,1000),
('gaymolemo', 'gayington',100,55),
('Gaynhla', 'Gaymuleka', 17, 51);

select * from people;

create table class( name varchar(100),Onias_boring_level int, How_much_do_u_want_to_sleep int, I_want_to_go_home  BIT );-- Yes (1) or No (0)
insert into class( name, Onias_boring_level,How_much_do_u_want_to_sleep,I_want_to_go_home) values
('Davis', 100000, 50,1),
('gomolemo', 100000, 100,1),
('Leo',100000,76,1),
('Alexis',100000,80,1),
('Bass',100000,99,1),
('MK',100000,100,1),
('Tshepo',100000,97,1),
('Lesego',100000,23,0),
('Tumelo',100000,100,1);
select * from class;

SELECT 
class.name,class.Onias_boring_level,class.How_much_do_u_want_to_sleep,
    CASE 
        WHEN class.I_want_to_go_home = 1 THEN 'Yes'
        WHEN class.I_want_to_go_home = 0 THEN 'No'
        ELSE 'Unknown'
    END AS I_want_to_go_homeeeeeeeee
FROM class;

UPDATE table
add spot.. var chs