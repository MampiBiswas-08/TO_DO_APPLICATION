$(document).ready(function(){
    console.log("ajax is ready");
    
    $("#btnRegister").click(function(event){
        event.preventDefault();
        console.log("Button click");

        const todo_id = $('#todo_id').val();
        const todo_title = $('#todo_title').val();
        const todo_description = $('#todo_description').val();
        const csrfmiddlewaretoken = $('input[name="csrfmiddlewaretoken"]').val();

        $.ajax({
            url: todo_id? `/todo/edit/${todo_id}/` : `/todo/add/`,
            method: "POST",
            data:{
                todo_id: todo_id,
                todo_title: todo_title,
                todo_description: todo_description,
                csrfmiddlewaretoken: csrfmiddlewaretoken
            },
            success: function(response){
                $("#todo_title").val("");
                $("#todo_description").val("");
                $('#btnRegister').text('Add');

                $("#acknowledge").text(response.message)
                    .css("color", "green")
                    .fadeIn().delay(3000).fadeOut();

                $("#todo_list").html(response.todos)
            },
            error: function(error){
                const errorMsg = error.responseJSON?.message || "An error occur";
                $("#acknowledge").text(errorMsg)
                    .css("color", "red")
                    .fadeIn().delay(2000).fadeOut();

            }
        });

    });

    
    $(document).on('click', '.edit-btn', function(event){
        event.preventDefault();
        const todo_id = $(this).data('id');
        const todo_title = $(this).data('title');
        const todo_description = $(this).data('description');

        console.log(`todo ID: ${todo_id} todo Title: ${todo_title} todo Description: ${todo_description}`);

        $('#todo_id').val(todo_id);
        $('#todo_title').val(todo_title);
        $('#todo_description').val(todo_description);
        $('#btnRegister').text('Update');
    });

    $(document).on('click', '.delete-btn', function(event){
        event.preventDefault();
        const todo_id = $(this).data('id');
        const csrfToken = $("input[name='csrfmiddlewaretoken']").val();

        if(!confirm("Are you sure to delete this todo"))
            return;

        $.ajax({
            url:`/todo/delete/${todo_id}/`,
            method:'POST',
            data: {
                csrfmiddlewaretoken: csrfToken
            },
            success: function(response){
                $("#acknowledge").text(response.message)
                    .css("color", "green")
                    .fadeIn().delay(2000).fadeOut();
               
                $("#todo_list").html(response.todos)   
            },
            error: function(err) {
                $("#acknowledge").text("Failed to delete the Todo")
                     .css("color", "green")
                     .fadeIn().delay(2000).fadeOut()
            }
        });
    });
});
