
$(document).ready(function () {

    // Form submission using jQuery
    $("#registrationForm").submit(function (event) {

        event.preventDefault();

        let name = $("#fullname").val().trim();
        let email = $("#email").val().trim();
        let phone = $("#phone").val().trim();
        let dob = $("#dob").val();
        let gender = $("#gender").val();
        let course = $("#course").val();
        let address = $("#address").val().trim();

        // JavaScript validation
        if (name.length < 3) {
            alert("Name must contain at least 3 characters.");
            return;
        }

        if (!/^[0-9]{10}$/.test(phone)) {
            alert("Enter a valid 10-digit phone number.");
            return;
        }

        // Display submitted details safely
        let details = [
            ["Full Name", name],
            ["Email", email],
            ["Phone Number", phone],
            ["Date of Birth", dob],
            ["Gender", gender],
            ["Course", course],
            ["Address", address]
        ];

        $("#displayDetails").empty();

        details.forEach(function (item) {

            let row = $("<div>").addClass("detail-item");

            $("<strong>").text(item[0] + ": ").appendTo(row);
            $("<span>").text(item[1]).appendTo(row);

            $("#displayDetails").append(row);
        });

        // Hide form and display result
        $("#formBox").hide();
        $("#detailsBox").show();

    });

    // Register another student
    $("#backButton").click(function () {

        $("#registrationForm")[0].reset();

        $("#detailsBox").hide();
        $("#formBox").show();

    });

});
