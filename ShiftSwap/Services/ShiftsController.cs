using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ShiftSwap.Services;

namespace ShiftSwap.Controllers
{
    [ApiController]
    [Route("api/shifts")]
    public class ShiftsController : Controller
    {
        private readonly AppDbContext _context;
        public ShiftsController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var list = await _context.Shifts.ToListAsync();
            return Ok(list);
        }

        [HttpPost]
        public async Task<IActionResult> Add(Shift shift)
        {
            _context.Shifts.Add(shift);
            await _context.SaveChangesAsync();
            return Ok();
        }
    }
}
