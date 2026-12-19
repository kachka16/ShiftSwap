using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ShiftSwap.Services;

namespace ShiftSwap.Controllers
{
    [ApiController]
    [Route("api/employeeDays")]
    public class EmployeeAvailableDayController : Controller
    {
        private readonly AppDbContext _context;
        public EmployeeAvailableDayController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var list = await _context.EmployeeAvailableDays.ToListAsync();
            return Ok(list);
        }

    }
}
