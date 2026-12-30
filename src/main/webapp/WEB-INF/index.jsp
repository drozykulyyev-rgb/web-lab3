<%@ page contentType="text/html;charset=UTF-8" %>
<%@ page import="itmo.web.Result" %>

<jsp:useBean id="resultBean" class="itmo.web.ResultBean" scope="session"/>

<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Лабораторная работа №3</title>

    <link rel="stylesheet"
          href="${pageContext.request.contextPath}/css/style.css">
</head>

<body class="main-page">

    <header>
        <h1>Лабораторная работа №3</h1>
        <p>Розыкулыев Дидар | Группа P3231 | Вариант 48744772</p>
    </header>

    <main>

        <div class="content">

            <section class="panel">

                <h2>Координатная плоскость</h2>

                <canvas id="graph" width="320" height="320"></canvas>

                <p class="description">
                    Зелёная точка — попадание в область,
                    красная — промах.
                </p>

            </section>

            <section class="panel">

                <h2>Введите координаты</h2>

                <form action="${pageContext.request.contextPath}/controller"
                      method="GET">

                    <p>X (выберите одно значение):</p>

                    <div class="checkboxes">

                        <% for (int i = -3; i <= 5; i++) { %>

                            <label>
                                <input type="checkbox" name="x" value="<%= i %>">
                                <%= i %>
                            </label>

                        <% } %>

                    </div>

                    <p>Y (-3 &lt; Y &lt; 3):</p>

                    <input type="text" name="y" placeholder="Например, 1.5">

                    <p>Радиус R:</p>

                    <select name="r" required>
                        <option value="">Выберите R</option>
                        <option value="1">1</option>
                        <option value="1.5">1.5</option>
                        <option value="2">2</option>
                        <option value="2.5">2.5</option>
                        <option value="3">3</option>
                    </select>

                    <button type="submit">Проверить</button>

                </form>

            </section>

        </div>

        <section class="panel history">

            <h2>История результатов</h2>

            <table>
                <tr>
                    <th>X</th>
                    <th>Y</th>
                    <th>R</th>
                    <th>Результат</th>
                </tr>

                <% for (Result result : resultBean.getResults()) { %>

                    <tr data-x="<%= result.getX().toPlainString() %>"
                        data-y="<%= result.getY().toPlainString() %>"
                        data-r="<%= result.getR().toPlainString() %>"
                        data-hit="<%= result.isHit() %>">

                        <td><%= result.getX().toPlainString() %></td>
                        <td><%= result.getY().toPlainString() %></td>
                        <td><%= result.getR().toPlainString() %></td>
                        <td><%= result.isHit() ? "Попадание" : "Промах" %></td>

                    </tr>

                <% } %>

            </table>

        </section>

    </main>

    <script src="${pageContext.request.contextPath}/js/validation.js"></script>
    <script src="${pageContext.request.contextPath}/js/graph.js"></script>

</body>
</html>