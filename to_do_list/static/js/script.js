$(document).ready(function(){
    console.log("ajax is ready");

    const $homePage = $('.home-page');
    const $previewCard = $('.preview-card');

    if ($homePage.length && $previewCard.length && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        $homePage.on('mousemove', function(event){
            const rect = this.getBoundingClientRect();
            const x = (event.clientX - rect.left) / rect.width - 0.5;
            const y = (event.clientY - rect.top) / rect.height - 0.5;

            $previewCard.css('transform',
                `translate3d(${x * 10}px, ${y * 8}px, 0) rotateX(${-y * 3}deg) rotateY(${x * 4}deg) rotateZ(1.5deg)`
            );

            $('.orbit-one').css('transform', `translate(${x * -22}px, ${y * -18}px)`);
            $('.orbit-two').css('transform', `translate(${x * 28}px, ${y * 24}px)`);
        });

        $homePage.on('mouseleave', function(){
            $previewCard.css('transform', 'translate3d(0, 0, 0) rotateX(0) rotateY(0) rotateZ(1.5deg)');
            $('.orbit-one, .orbit-two').css('transform', 'translate(0, 0)');
        });
    }
    
        $("#todo-form").submit(function(event){
            event.preventDefault();
            console.log("Form submit");

            const todo_id = $('#todo_id').val();
            const todo_title = $('#todo_title').val();
            const todo_description = $('#todo_description').val();
            const csrfmiddlewaretoken = $('input[name="csrfmiddlewaretoken"]').val();

            $.ajax({
                url: todo_id ? `/todo/edit/${todo_id}/` : `/todo/add/`,
                method: "POST",
                data:{
                    todo_id: todo_id,
                    todo_title: todo_title,
                    todo_description: todo_description,
                    csrfmiddlewaretoken: csrfmiddlewaretoken
                },
                success: function(response){
                    $("#todo_id").val("");
                    $("#todo_title").val("");
                    $("#todo_description").val("");
                    $('#submit-label').text('Add task');
                    $('#form-heading').text('Create a task');

                    $("#acknowledge").text(response.message)
                        .css("color", "green")
                        .fadeIn().delay(3000).fadeOut();

                    $("#todo_list").html(response.todos);
                },
                error: function(error){
                    const errorMsg = error.responseJSON?.message || "An error occurred";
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
        $('#submit-label').text('Update task');
        $('#form-heading').text('Edit task');
        $('#todo_title').focus();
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
