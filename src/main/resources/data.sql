-- One admin user, named admin1 with passwor 4dm1n and authority admin
INSERT INTO authorities(id,authority) VALUES (1,'ADMIN');
INSERT INTO appusers(id,username,password,authority) VALUES (1,'admin1','$2a$10$nMmTWAhPTqXqLDJTag3prumFrAJpsYtroxf0ojesFYq0k4PmcbWUS',1);

-- Ten player users, named player1 with passwor 0wn3r
INSERT INTO authorities(id,authority) VALUES (2,'PLAYER');
INSERT INTO appusers(id,username,password,authority) VALUES (4,'player1','$2a$10$DaS6KIEfF5CRTFrxIoGc7emY3BpZZ0.fVjwA3NiJ.BjpGNmocaS3e',2);
INSERT INTO appusers(id,username,password,authority) VALUES (5,'player2','$2a$10$DaS6KIEfF5CRTFrxIoGc7emY3BpZZ0.fVjwA3NiJ.BjpGNmocaS3e',2);
INSERT INTO appusers(id,username,password,authority) VALUES (6,'player3','$2a$10$DaS6KIEfF5CRTFrxIoGc7emY3BpZZ0.fVjwA3NiJ.BjpGNmocaS3e',2);
INSERT INTO appusers(id,username,password,authority) VALUES (7,'player4','$2a$10$DaS6KIEfF5CRTFrxIoGc7emY3BpZZ0.fVjwA3NiJ.BjpGNmocaS3e',2);
INSERT INTO appusers(id,username,password,authority) VALUES (8,'player5','$2a$10$DaS6KIEfF5CRTFrxIoGc7emY3BpZZ0.fVjwA3NiJ.BjpGNmocaS3e',2);
INSERT INTO appusers(id,username,password,authority) VALUES (9,'player6','$2a$10$DaS6KIEfF5CRTFrxIoGc7emY3BpZZ0.fVjwA3NiJ.BjpGNmocaS3e',2);
INSERT INTO appusers(id,username,password,authority) VALUES (10,'player7','$2a$10$DaS6KIEfF5CRTFrxIoGc7emY3BpZZ0.fVjwA3NiJ.BjpGNmocaS3e',2);
INSERT INTO appusers(id,username,password,authority) VALUES (11,'player8','$2a$10$DaS6KIEfF5CRTFrxIoGc7emY3BpZZ0.fVjwA3NiJ.BjpGNmocaS3e',2);
INSERT INTO appusers(id,username,password,authority) VALUES (12,'player9','$2a$10$DaS6KIEfF5CRTFrxIoGc7emY3BpZZ0.fVjwA3NiJ.BjpGNmocaS3e',2);
INSERT INTO appusers(id,username,password,authority) VALUES (13,'player10','$2a$10$DaS6KIEfF5CRTFrxIoGc7emY3BpZZ0.fVjwA3NiJ.BjpGNmocaS3e',2);
INSERT INTO appusers(id,username,password,authority) VALUES (14,'WMR4374','$2a$10$DaS6KIEfF5CRTFrxIoGc7emY3BpZZ0.fVjwA3NiJ.BjpGNmocaS3e',2);
INSERT INTO appusers(id,username,password,authority) VALUES (15,'MDP3345','$2a$10$DaS6KIEfF5CRTFrxIoGc7emY3BpZZ0.fVjwA3NiJ.BjpGNmocaS3e',2);
INSERT INTO appusers(id,username,password,authority) VALUES (16,'BPV2455','$2a$10$DaS6KIEfF5CRTFrxIoGc7emY3BpZZ0.fVjwA3NiJ.BjpGNmocaS3e',2);
INSERT INTO appusers(id,username,password,authority) VALUES (17,'MTD8580','$2a$10$DaS6KIEfF5CRTFrxIoGc7emY3BpZZ0.fVjwA3NiJ.BjpGNmocaS3e',2);
INSERT INTO appusers(id,username,password,authority) VALUES (18,'migsorrod1','$2a$10$DaS6KIEfF5CRTFrxIoGc7emY3BpZZ0.fVjwA3NiJ.BjpGNmocaS3e',2);
INSERT INTO appusers(id,username,password,authority) VALUES (19,'marpadgom1','$2a$10$DaS6KIEfF5CRTFrxIoGc7emY3BpZZ0.fVjwA3NiJ.BjpGNmocaS3e',2);
INSERT INTO appusers(id,username,password,authority) VALUES (20,'iestrada','$2a$10$DaS6KIEfF5CRTFrxIoGc7emY3BpZZ0.fVjwA3NiJ.BjpGNmocaS3e',2);

INSERT INTO players(id, first_name, last_name, email, user_id) VALUES (1, 'Miguel', 'Garcia', 'miguel@gmail.com', 15);
INSERT INTO players(id, first_name, last_name, email, user_id) VALUES (2, 'Javi', 'Martos', 'javi@gmail.com', 16);
INSERT INTO players(id, first_name, last_name, email, user_id) VALUES (3, 'Kiko', 'Garcia', 'ertrdf@gmail.com', 4);
INSERT INTO players(id, first_name, last_name, email, user_id) VALUES (4, 'Josele', 'Cegri', 'jfjtrt@gmail.com', 14);
INSERT INTO players(id, first_name, last_name, email, user_id) VALUES (5, 'Coquelin', 'Garcia', 'dfdgd@gmail.com', 5);
INSERT INTO players(id, first_name, last_name, email, user_id) VALUES (6, 'Carlos', 'Galesa', 'asdfas@gmail.com', 17);
INSERT INTO players(id, first_name, last_name, email, user_id) VALUES (7, '', '', '', 1);
INSERT INTO players(id, first_name, last_name, email, user_id) VALUES (8, 'Bedilia', 'Estrada Torres', 'iestrada@us.es', 20);


-- INSERT INTO matches(id, state, start_date, finish_date, creator_id, winner_id)
--                             VALUES (1, 'FINISHED', '2024-11-08 09:00', '2024-11-08 09:10', 1, 1),
--                              (2, 'STARTED', '2024-11-08 09:00', '2024-11-08 09:10', 3, 2),
--                              (3, 'CREATED', '2024-11-08 09:00', '2024-11-08 09:10', 6, 6),
--                              (4, 'FINISHED', '2024-11-08 09:00', '2024-11-08 09:10', 1, 3);


-- INSERT INTO match_players(match_id, player_id) VALUES (1, 1), (1, 2), (2, 3), (2, 2), (3, 6), (3, 5), (4, 1), (4, 3);

