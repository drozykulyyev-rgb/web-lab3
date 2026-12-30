package itmo.web;

import jakarta.servlet.DispatcherType;
import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import java.io.IOException;
import java.math.BigDecimal;
import java.util.Set;

@WebServlet("/area-check")
public class AreaCheckServlet extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest request,
                         HttpServletResponse response)
            throws ServletException, IOException {

        if (request.getDispatcherType() != DispatcherType.FORWARD) {
            response.sendError(404);
            return;
        }

        try {
            BigDecimal x = parseDecimal(request.getParameter("x"));
            BigDecimal y = parseDecimal(request.getParameter("y"));
            BigDecimal r = parseDecimal(request.getParameter("r"));

            if (!Set.of("1", "1.5", "2", "2.5", "3")
                    .contains(r.stripTrailingZeros().toPlainString())) {
                response.sendError(400);
                return;
            }

            boolean fromGraph =
                    "graph".equals(request.getParameter("source"));

            if (!fromGraph) {
                if (request.getParameterValues("x").length != 1
                        || x.compareTo(BigDecimal.valueOf(-3)) < 0
                        || x.compareTo(BigDecimal.valueOf(5)) > 0
                        || x.stripTrailingZeros().scale() > 0
                        || y.compareTo(BigDecimal.valueOf(-3)) <= 0
                        || y.compareTo(BigDecimal.valueOf(3)) >= 0) {

                    response.sendError(400);
                    return;
                }
            } else {
                BigDecimal limit = r.multiply(BigDecimal.valueOf(4))
                        .add(new BigDecimal("0.00003"));

                if (x.abs().multiply(BigDecimal.valueOf(3))
                        .compareTo(limit) > 0
                        || y.abs().multiply(BigDecimal.valueOf(3))
                        .compareTo(limit) > 0) {

                    response.sendError(400);
                    return;
                }
            }

            boolean hit = checkArea(x, y, r);

            ResultBean bean = (ResultBean) request.getSession()
                    .getAttribute("resultBean");

            if (bean == null) {
                bean = new ResultBean();
                request.getSession().setAttribute("resultBean", bean);
            }

            bean.addResult(new Result(x, y, r, hit));

            request.setAttribute("x", x.toPlainString());
            request.setAttribute("y", y.toPlainString());
            request.setAttribute("r", r.toPlainString());
            request.setAttribute("hit", hit);

            request.getRequestDispatcher("/WEB-INF/result.jsp")
                    .forward(request, response);

        } catch (NumberFormatException e) {
            response.sendError(400);
        }
    }

    private BigDecimal parseDecimal(String value) {
        if (value == null || value.length() > 1024
                || !value.matches("[+-]?\\d+(\\.\\d+)?")) {
            throw new NumberFormatException();
        }

        return new BigDecimal(value);
    }

    private boolean checkArea(BigDecimal x, BigDecimal y,
                              BigDecimal r) {

        BigDecimal zero = BigDecimal.ZERO;
        BigDecimal two = BigDecimal.valueOf(2);
        BigDecimal halfR = r.divide(two);

        boolean rectangle = x.compareTo(zero) >= 0
                && x.compareTo(halfR) <= 0
                && y.compareTo(zero) >= 0
                && y.compareTo(r) <= 0;

        boolean circle = x.compareTo(zero) <= 0
                && y.compareTo(zero) >= 0
                && x.multiply(x).add(y.multiply(y))
                .compareTo(halfR.multiply(halfR)) <= 0;

        boolean triangle = x.compareTo(zero) <= 0
                && x.compareTo(r.negate()) >= 0
                && y.compareTo(zero) <= 0
                && y.compareTo(x.add(r).negate().divide(two)) >= 0;

        return rectangle || circle || triangle;
    }
}