SELECT
    Users.name as NAME, SUM(Transactions.amount) as BALANCE
FROM Transactions
INNER JOIN Users
    ON Users.account = Transactions.account
GROUP BY Users.account
HAVING SUM(Transactions.amount) > 10000;