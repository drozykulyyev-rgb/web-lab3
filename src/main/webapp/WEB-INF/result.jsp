<%@ page contentType="text/html;charset=UTF-8" %>

<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">

    <meta name="viewport" content="width=device-width, initial-scale=1.0">

<link rel="stylesheet"
      href="${pageContext.request.contextPath}/css/style.css">
    <title>Результат проверки</title>
</head>


<body>
    <h1>Результат проверки</h1>

    <table border="1">
        <tr>
            <th>X</th>
            <th>Y</th>
            <th>R</th>
            <th>Результат</th>
        </tr>

        <tr>
            <td>${x}</td>
            <td>${y}</td>
            <td>${r}</td>
            <td>${hit ? 'Попадание' : 'Промах'}</td>


        </tr>

    </table>

    <a href="${pageContext.request.contextPath}/controller">Вернуться назад</a>


</body>
</html>